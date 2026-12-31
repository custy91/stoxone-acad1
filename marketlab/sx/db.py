"""SQLite snapshot store for MarketLab / StoxPulse so cold boots and endpoints return immediately
from cached state while background threads refresh live prices, F&O structure, and sectors."""
import json
import os
import sqlite3
import threading
import time
from pathlib import Path

from . import market as M

_DATA_DIR = Path(os.environ.get("MARKETLAB_DATA_DIR") or str(M.DATA))
_DB_PATH = _DATA_DIR / "stoxpulse.sqlite"
_LOCK = threading.RLock()
_CONN = None


def _conn():
    global _CONN
    if _CONN is not None:
        return _CONN
    _DATA_DIR.mkdir(parents=True, exist_ok=True)
    c = sqlite3.connect(str(_DB_PATH), check_same_thread=False, timeout=10.0)
    c.execute("PRAGMA journal_mode=WAL;")
    c.execute("PRAGMA synchronous=NORMAL;")
    c.execute(
        """
        CREATE TABLE IF NOT EXISTS kv_snapshots (
            key TEXT PRIMARY KEY,
            updated_at REAL NOT NULL,
            payload_json TEXT NOT NULL
        )
        """
    )
    c.commit()
    _CONN = c
    return _CONN


def get_snap(key: str, max_age: float | None = None):
    with _LOCK:
        try:
            row = _conn().execute(
                "SELECT updated_at, payload_json FROM kv_snapshots WHERE key = ?",
                (key,),
            ).fetchone()
            if not row:
                return None
            updated_at, payload_json = row
            if max_age is not None and (time.time() - float(updated_at)) > max_age:
                return None
            return json.loads(payload_json)
        except Exception:
            return None


def set_snap(key: str, payload) -> None:
    try:
        raw = json.dumps(payload, separators=(",", ":"))
    except Exception:
        return
    with _LOCK:
        try:
            c = _conn()
            c.execute(
                """
                INSERT INTO kv_snapshots (key, updated_at, payload_json)
                VALUES (?, ?, ?)
                ON CONFLICT(key) DO UPDATE SET
                    updated_at = excluded.updated_at,
                    payload_json = excluded.payload_json
                """,
                (key, time.time(), raw),
            )
            c.commit()
        except Exception:
            pass
