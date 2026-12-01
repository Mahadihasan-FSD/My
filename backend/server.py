import asyncio
import time
from collections import defaultdict
from contextlib import suppress
from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import DESCENDING, IndexModel
import os
import logging
from pathlib import Path
from html import escape
from pydantic import BaseModel, Field, EmailStr, field_validator
import uuid
from datetime import datetime, timezone

from email_service import send_email

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]
OWNER_EMAIL = os.environ['OWNER_EMAIL']
EMAIL_FROM_NAME = os.environ['EMAIL_FROM_NAME']

INDEXES: dict[str, list[IndexModel]] = {
    "contact_messages": [
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
    ],
}

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)

app = FastAPI()
api_router = APIRouter(prefix="/api")

_hits: dict[str, list[float]] = defaultdict(list)
RATE_LIMIT, RATE_WINDOW = 5, 600


class ContactIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    message: str = Field(min_length=10, max_length=3000)
    company: str = ""  # honeypot

    @field_validator("name", "message")
    @classmethod
    def strip(cls, v: str) -> str:
        return v.strip()


def _contact_html(name: str, email: str, message: str) -> str:
    msg = escape(message).replace("\n", "<br>")
    return (
        '<table role="presentation" width="100%" style="background:#0A0A0B"><tr><td style="padding:32px;'
        'font-family:Arial,sans-serif;color:#F4F4F6">'
        '<p style="font-size:12px;letter-spacing:3px;color:#7C5CFF;margin:0 0 16px">NEW PORTFOLIO ENQUIRY</p>'
        f'<p style="font-size:20px;margin:0 0 4px"><strong>{escape(name)}</strong></p>'
        f'<p style="margin:0 0 24px;color:#A1A1B0">{escape(email)}</p>'
        f'<p style="font-size:15px;line-height:1.6;margin:0 0 24px">{msg}</p>'
        f'<p style="font-size:12px;color:#8E8E9F">Sent by {escape(EMAIL_FROM_NAME)} contact form.</p>'
        '</td></tr></table>'
    )


@api_router.get("/")
async def root():
    return {"message": "ok"}


@api_router.post("/contact")
async def contact(payload: ContactIn, request: Request):
    if payload.company:
        return {"status": "success"}
    ip = request.headers.get("x-forwarded-for", request.client.host if request.client else "anon").split(",")[0]
    now = time.time()
    _hits[ip] = [t for t in _hits[ip] if now - t < RATE_WINDOW]
    if len(_hits[ip]) >= RATE_LIMIT:
        raise HTTPException(status_code=429, detail="Too many messages. Please try again later.")
    _hits[ip].append(now)

    doc = {
        "id": str(uuid.uuid4()),
        "name": payload.name,
        "email": payload.email,
        "message": payload.message,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "email_sent": False,
    }
    await db.contact_messages.insert_one(doc)
    await send_email(
        to=OWNER_EMAIL,
        subject=f"New enquiry from {payload.name}",
        html=_contact_html(payload.name, payload.email, payload.message),
    )
    await db.contact_messages.update_one({"id": doc["id"]}, {"$set": {"email_sent": True}})
    return {"status": "success", "id": doc["id"]}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
