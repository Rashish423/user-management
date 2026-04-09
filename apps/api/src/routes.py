from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from .database import get_db
from .models import User, UserRole
from .schemas import UserCreate, UserUpdate, UserResponse, PaginatedUserResponse, PaginationMeta
from .config import settings

router = APIRouter(prefix="/api/users", tags=["users"])


@router.get("", response_model=PaginatedUserResponse)
def list_users(
    page: int = Query(1, ge=1),
    page_size: int = Query(settings.DEFAULT_PAGE_SIZE, ge=1, le=settings.MAX_PAGE_SIZE),
    search: str = Query(None),
    role: str = Query(None),
    is_active: bool = Query(None),
    sort_by: str = Query("id"),
    sort_order: str = Query("asc"),
    db: Session = Depends(get_db),
) -> PaginatedUserResponse:
    """List all users with pagination, filtering, and sorting."""
    query = db.query(User)

    # Apply filters
    if search:
        search_term = f"%{search.lower()}%"
        query = query.filter(
            (User.username.ilike(search_term)) | (User.full_name.ilike(search_term))
        )

    if role:
        try:
            role_enum = UserRole(role.lower())
            query = query.filter(User.role == role_enum)
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Invalid role: {role}")

    if is_active is not None:
        query = query.filter(User.is_active == is_active)

    # Apply sorting
    sort_columns = {
        "id": User.id,
        "username": User.username,
        "fullName": User.full_name,
        "full_name": User.full_name,
        "role": User.role,
        "active": User.is_active,
        "is_active": User.is_active,
        "createdAt": User.created_at,
        "created_at": User.created_at,
        "updatedAt": User.updated_at,
        "updated_at": User.updated_at,
    }

    if sort_by in sort_columns:
        column = sort_columns[sort_by]
        if sort_order.lower() == "desc":
            query = query.order_by(column.desc())
        else:
            query = query.order_by(column.asc())
    else:
        query = query.order_by(User.id.asc())

    # Get total count before pagination
    total = query.count()

    # Apply pagination
    skip = (page - 1) * page_size
    users = query.offset(skip).limit(page_size).all()

    # Calculate total pages
    total_pages = (total + page_size - 1) // page_size

    return PaginatedUserResponse(
        data=[UserResponse.model_validate(user) for user in users],
        meta=PaginationMeta(
            page=page,
            page_size=page_size,
            total=total,
            total_pages=total_pages,
        ),
    )


@router.get("/{user_id}", response_model=UserResponse)
def get_user(user_id: int, db: Session = Depends(get_db)) -> UserResponse:
    """Get a specific user by ID."""
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail=f"User with id {user_id} not found")

    return UserResponse.model_validate(user)


@router.post("", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def create_user(user_data: UserCreate, db: Session = Depends(get_db)) -> UserResponse:
    """Create a new user."""
    # Check if username already exists
    existing_user = db.query(User).filter(User.username == user_data.username).first()
    if existing_user:
        raise HTTPException(
            status_code=400, detail=f"Username '{user_data.username}' already exists"
        )

    # Create new user
    new_user = User(
        username=user_data.username,
        full_name=user_data.full_name,
        role=user_data.role,
        is_active=user_data.is_active,
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return UserResponse.model_validate(new_user)


@router.put("/{user_id}", response_model=UserResponse)
def update_user(
    user_id: int, user_data: UserUpdate, db: Session = Depends(get_db)
) -> UserResponse:
    """Update an existing user."""
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail=f"User with id {user_id} not found")

    # Check if username is being updated and if it already exists
    if user_data.username and user_data.username != user.username:
        existing_user = db.query(User).filter(User.username == user_data.username).first()
        if existing_user:
            raise HTTPException(
                status_code=400, detail=f"Username '{user_data.username}' already exists"
            )

    # Update fields
    if user_data.username is not None:
        user.username = user_data.username
    if user_data.full_name is not None:
        user.full_name = user_data.full_name
    if user_data.role is not None:
        user.role = user_data.role
    if user_data.is_active is not None:
        user.is_active = user_data.is_active

    db.commit()
    db.refresh(user)

    return UserResponse.model_validate(user)


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(user_id: int, db: Session = Depends(get_db)) -> None:
    """Delete a user."""
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail=f"User with id {user_id} not found")

    db.delete(user)
    db.commit()
