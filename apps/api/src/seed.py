"""
Database seeding script - Populates the database with sample users.

Usage:
    python src/seed.py
"""

from sqlalchemy.orm import Session
from .database import SessionLocal, engine
from .models import User, UserRole, Base

# Sample users data
SAMPLE_USERS = [
    {
        "username": "pablo_picasso",
        "full_name": "Pablo Picasso",
        "role": UserRole.ADMIN,
        "is_active": True,
    },
    {
        "username": "marie_curie",
        "full_name": "Marie Curie",
        "role": UserRole.EDITOR,
        "is_active": True,
    },
    {
        "username": "vincent_vg",
        "full_name": "Vincent van Gogh",
        "role": UserRole.USER,
        "is_active": False,
    },
    {
        "username": "leonardo_da_vinci",
        "full_name": "Leonardo da Vinci",
        "role": UserRole.ADMIN,
        "is_active": True,
    },
    {
        "username": "aurora_vasquez",
        "full_name": "Aurora Vasquez",
        "role": UserRole.COORDINATOR,
        "is_active": True,
    },
    {
        "username": "samuel_martinez",
        "full_name": "Samuel Martinez",
        "role": UserRole.USER,
        "is_active": True,
    },
    {
        "username": "clara_foster",
        "full_name": "Clara Foster",
        "role": UserRole.EDITOR,
        "is_active": True,
    },
    {
        "username": "henry_lawrence",
        "full_name": "Henry Lawrence",
        "role": UserRole.NURSE,
        "is_active": True,
    },
    {
        "username": "alice_johnson",
        "full_name": "Alice Johnson",
        "role": UserRole.ADMIN,
        "is_active": True,
    },
    {
        "username": "bob_smith",
        "full_name": "Bob Smith",
        "role": UserRole.EDITOR,
        "is_active": True,
    },
    {
        "username": "carol_white",
        "full_name": "Carol White",
        "role": UserRole.COORDINATOR,
        "is_active": True,
    },
    {
        "username": "david_brown",
        "full_name": "David Brown",
        "role": UserRole.USER,
        "is_active": False,
    },
    {
        "username": "emma_davis",
        "full_name": "Emma Davis",
        "role": UserRole.NURSE,
        "is_active": True,
    },
    {
        "username": "frank_miller",
        "full_name": "Frank Miller",
        "role": UserRole.EDITOR,
        "is_active": True,
    },
    {
        "username": "grace_lee",
        "full_name": "Grace Lee",
        "role": UserRole.ADMIN,
        "is_active": True,
    },
    {
        "username": "henry_wilson",
        "full_name": "Henry Wilson",
        "role": UserRole.USER,
        "is_active": True,
    },
    {
        "username": "iris_anderson",
        "full_name": "Iris Anderson",
        "role": UserRole.COORDINATOR,
        "is_active": True,
    },
    {
        "username": "jack_taylor",
        "full_name": "Jack Taylor",
        "role": UserRole.NURSE,
        "is_active": True,
    },
    {
        "username": "karen_thomas",
        "full_name": "Karen Thomas",
        "role": UserRole.EDITOR,
        "is_active": False,
    },
    {
        "username": "lewis_jackson",
        "full_name": "Lewis Jackson",
        "role": UserRole.USER,
        "is_active": True,
    },
]


def seed_database() -> None:
    """Seed the database with sample users."""
    print("🌱 Starting database seeding...")

    # Create tables
    Base.metadata.create_all(bind=engine)
    print("✓ Database tables created")

    db: Session = SessionLocal()
    try:
        # Check if data already exists
        existing_count = db.query(User).count()
        if existing_count > 0:
            print(f"⚠ Database already contains {existing_count} users")
            response = input("Do you want to clear and reseed? (yes/no): ").strip().lower()
            if response != "yes":
                print("✗ Seeding cancelled")
                return

            # Delete existing users
            db.query(User).delete()
            db.commit()
            print(f"✓ Deleted {existing_count} existing users")

        # Insert sample users
        users_to_insert = []
        for user_data in SAMPLE_USERS:
            user = User(**user_data)
            users_to_insert.append(user)

        db.add_all(users_to_insert)
        db.commit()

        # Verify insertion
        user_count = db.query(User).count()
        print(f"✓ Successfully seeded {user_count} users into the database")

        # Display summary
        print("\n📊 Database Summary:")
        print(f"   Total Users: {user_count}")

        for role in UserRole:
            count = db.query(User).filter(User.role == role).count()
            print(f"   - {role.value.title()}: {count}")

        active_count = db.query(User).filter(User.is_active == True).count()
        inactive_count = db.query(User).filter(User.is_active == False).count()
        print(f"   - Active: {active_count}")
        print(f"   - Inactive: {inactive_count}")

        print("\n✅ Seeding completed successfully!")

    except Exception as e:
        db.rollback()
        print(f"✗ Error during seeding: {str(e)}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
