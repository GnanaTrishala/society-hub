from datetime import datetime

from pydantic import BaseModel, EmailStr, Field, field_validator, model_validator

from app.models.user import UserRole


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserLogin(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class UserRegister(BaseModel):
    full_name: str = Field(min_length=2, max_length=255)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    role: UserRole = UserRole.RESIDENT
    apartment_number: str | None = Field(default=None, max_length=50)
    building_name: str | None = Field(default=None, max_length=100)

    @field_validator("full_name", "apartment_number", "building_name", mode="before")
    @classmethod
    def strip_strings(cls, value: str | None) -> str | None:
        if isinstance(value, str):
            stripped = value.strip()
            return stripped or None
        return value

    @model_validator(mode="after")
    def validate_resident_fields(self) -> "UserRegister":
        if self.role == UserRole.RESIDENT:
            if not self.apartment_number or not self.building_name:
                raise ValueError(
                    "apartment_number and building_name are required for resident role"
                )
        return self


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    role: UserRole
    apartment_number: str | None
    building_name: str | None
    created_at: datetime

    model_config = {"from_attributes": True}
