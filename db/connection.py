from sqlalchemy import Engine

from db.config import get_settings


def get_engine() -> Engine:
    """Cached SQLAlchemy engine from DATABASE_URL in .env."""
    from backend.data_access import get_cached_engine

    return get_cached_engine(get_settings().database_url)
