from pydantic import BaseModel, Field, field_validator, ConfigDict
from typing import Optional
from datetime import datetime

from .models import UserRole

def to_camel_case(snake_str: str) -> str:
    """Convert snake_case to camelCase."""
    components = snake_str.split('_')
    return components[0] + ''.join(x.title() for x in components[1:])


class UserBase(BaseModel):
    """Base user schema."""

    username: str = Field(..., min_length=1, max_length=100)
    full_name: str = Field(..., min_length=1, max_length=200)
    role: UserRole = Field(default=UserRole.USER)
    is_active: bool = Field(default=True)

    @field_validator("username")
    @classmethod
    def validate_username(cls, v: str) -> str:
        """Validate username format."""
        if not v.strip():
            raise ValueError("Username cannot be empty or whitespace")
        if len(v) < 3:
            raise ValueError("Username must be at least 3 characters long")
        if len(v) > 100:
            raise ValueError("Username must not exceed 100 characters")
        return v.strip()

    @field_validator("full_name")
    @classmethod
    def validate_full_name(cls, v: str) -> str:
        """Validate full name format."""
        if not v.strip():
            raise ValueError("Full name cannot be empty or whitespace")
        return v.strip()


class UserCreate(UserBase):
    """Schema for creating a user."""

    pass


class UserUpdate(BaseModel):
    """Schema for updating a user."""

    username: Optional[str] = Field(None, min_length=1, max_length=100)
    full_name: Optional[str] = Field(None, min_length=1, max_length=200)
    role: Optional[UserRole] = None
    is_active: Optional[bool] = None

    @field_validator("username")
    @classmethod
    def validate_username(cls, v: Optional[str]) -> Optional[str]:
        """Validate username format."""
        if v is None:
            return v
        if not v.strip():
            raise ValueError("Username cannot be empty or whitespace")
        if len(v) < 3:
            raise ValueError("Username must be at least 3 characters long")
        return v.strip()

    @field_validator("full_name")
    @classmethod
    def validate_full_name(cls, v: Optional[str]) -> Optional[str]:
        """Validate full name format."""
        if v is None:
            return v
        if not v.strip():
            raise ValueError("Full name cannot be empty or whitespace")
        return v.strip()


class UserResponse(UserBase):
    """Schema for user response."""

    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
        alias_generator=to_camel_case,
        populate_by_name=True,
    )


class PaginationMeta(BaseModel):
    """Pagination metadata."""

    page: int
    page_size: int
    total: int
    total_pages: int

    model_config = ConfigDict(
        alias_generator=to_camel_case,
        populate_by_name=True,
    )


class PaginatedUserResponse(BaseModel):
    """Paginated user response."""

    data: list[UserResponse]
    meta: PaginationMeta
