"""Create database tables. Run after PostgreSQL is available."""

from app.database import Base, engine
from app.models import maintenance_request, user  # noqa: F401

if __name__ == "__main__":
    Base.metadata.create_all(bind=engine)
    print("Database tables created.")
