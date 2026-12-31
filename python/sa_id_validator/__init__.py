"""Structural validation of South African ID numbers.

Checks the format, date of birth, citizenship digit and Luhn check digit. It does not look
anything up: a number can pass every check and still not belong to a real person.
"""

from __future__ import annotations

import calendar
import re
from dataclasses import dataclass
from datetime import date
from typing import Optional

__all__ = ["SaIdResult", "validate_sa_id", "is_valid_sa_id"]
__version__ = "1.1.0"

_CITIZENSHIP = {"0": "citizen", "1": "permanent_resident", "2": "refugee"}


@dataclass(frozen=True)
class SaIdResult:
    valid: bool
    reason: Optional[str] = None  # format, date_of_birth, citizenship or checksum
    date_of_birth: Optional[date] = None
    age: Optional[int] = None
    gender: Optional[str] = None  # female or male
    citizenship: Optional[str] = None  # citizen, permanent_resident or refugee


def _luhn_valid(id_number: str) -> bool:
    total = 0
    for index, char in enumerate(id_number):
        digit = int(char)
        if index % 2 == 1:
            digit *= 2
            if digit > 9:
                digit -= 9
        total += digit
    return total % 10 == 0


def validate_sa_id(value: str, today: Optional[date] = None) -> SaIdResult:
    """Validate a South African ID number. Spaces and dashes are ignored."""
    id_number = re.sub(r"[\s-]", "", str(value or ""))
    if not re.fullmatch(r"[0-9]{13}", id_number):
        return SaIdResult(False, "format")

    today = today or date.today()
    yy, month, day = int(id_number[0:2]), int(id_number[2:4]), int(id_number[4:6])
    year = 2000 + yy if yy <= today.year % 100 else 1900 + yy
    if not 1 <= month <= 12 or not 1 <= day <= calendar.monthrange(year, month)[1]:
        return SaIdResult(False, "date_of_birth")
    born = date(year, month, day)
    # Nobody is born in the future, so a date later this year belongs to someone born a century earlier.
    if born > today:
        born = date(year - 100, month, day)
    age = today.year - born.year - ((today.month, today.day) < (month, day))

    citizenship = _CITIZENSHIP.get(id_number[10])
    if citizenship is None:
        return SaIdResult(False, "citizenship")
    if not _luhn_valid(id_number):
        return SaIdResult(False, "checksum")

    gender = "female" if int(id_number[6]) <= 4 else "male"
    return SaIdResult(True, None, born, age, gender, citizenship)


def is_valid_sa_id(value: str, today: Optional[date] = None) -> bool:
    """True when the number passes every structural check."""
    return validate_sa_id(value, today).valid
