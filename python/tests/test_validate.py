from datetime import date, datetime

from sa_id_validator import is_valid_sa_id, validate_sa_id

TODAY = date(2026, 11, 29)


def test_valid_number_and_fields():
    r = validate_sa_id("8001015009087", today=TODAY)
    assert r.valid and r.date_of_birth == date(1980, 1, 1) and r.age == 46
    assert r.gender == "male" and r.citizenship == "citizen"


def test_ignores_spaces_and_dashes():
    assert is_valid_sa_id("800101 5009 087", today=TODAY)
    assert is_valid_sa_id("800101-5009-087", today=TODAY)


def test_date_later_this_year_is_a_century_ago():
    r = validate_sa_id("2612315009084", today=TODAY)
    assert r.valid and r.date_of_birth == date(1926, 12, 31) and r.age == 99


def test_born_today_is_a_newborn():
    r = validate_sa_id("2612315009084", today=date(2026, 12, 31))
    assert r.valid and r.date_of_birth == date(2026, 12, 31) and r.age == 0


def test_accepts_a_datetime_as_today():
    assert validate_sa_id("8001015009087", today=datetime(2026, 11, 29, 12)).age == 46


def test_rejects_non_ascii_digits():
    fullwidth = "8001015009087".translate({ord(str(d)): chr(0xFF10 + d) for d in range(10)})
    assert validate_sa_id(fullwidth, today=TODAY).reason == "format"
    assert validate_sa_id(fullwidth[:10] + "0" + fullwidth[11:], today=TODAY).reason == "format"


def test_failure_reasons():
    assert validate_sa_id("123", today=TODAY).reason == "format"
    assert validate_sa_id("8013015009087", today=TODAY).reason == "date_of_birth"
    assert validate_sa_id("8002305009087", today=TODAY).reason == "date_of_birth"
    assert validate_sa_id("8001015009587", today=TODAY).reason == "citizenship"
    assert validate_sa_id("8001015009088", today=TODAY).reason == "checksum"
