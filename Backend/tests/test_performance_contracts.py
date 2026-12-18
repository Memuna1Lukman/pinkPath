import os
import unittest


os.environ.setdefault("DATABASE_HOSTNAME", "localhost")
os.environ.setdefault("DATABASE_NAME", "pinkpath")
os.environ.setdefault("DATABASE_USERNAME", "postgres")
os.environ.setdefault("DATABASE_PASSWORD", "postgres")
os.environ.setdefault("DATABASE_PORT", "5432")
os.environ.setdefault("SECRET_KEY", "test")
os.environ.setdefault("ALGORITHM", "HS256")
os.environ.setdefault("ACCESS_TOKEN_EXPIRE_MINUTES", "30")

from raw.routes.appoint import MAX_APPOINTMENT_JOURNAL_ENTRIES, MAX_APPOINTMENT_REMINDERS
from raw.routes.guidelines import find_rules
from raw.routes.reminder import get_reminders, get_upcoming_reminders
from raw.schemas import PostProfile
from fastapi import Response


class QueryDouble:
    def __init__(self, rows=None):
        self.criteria = ()
        self.rows = rows or []
        self.page_limit = None
        self.ordering = ()

    def filter(self, *criteria):
        self.criteria = criteria
        return self

    def all(self):
        return self.rows[:self.page_limit] if self.page_limit is not None else self.rows

    def order_by(self, *_ordering):
        self.ordering = _ordering
        return self

    def offset(self, _offset):
        return self

    def limit(self, value):
        self.page_limit = value
        return self


class DatabaseDouble:
    def __init__(self):
        self.query_result = QueryDouble()

    def query(self, _model):
        return self.query_result


class PerformanceContractsTest(unittest.TestCase):
    def test_profile_country_is_normalized_for_index_lookup(self):
        profile = PostProfile(age=42, country="  Canada ")
        self.assertEqual(profile.country, "canada")

    def test_guideline_lookup_uses_normalized_value_without_lower_expression(self):
        db = DatabaseDouble()
        find_rules("  Canada ", 42, db)
        country_filter = db.query_result.criteria[0]
        self.assertEqual(country_filter.right.value, "canada")
        self.assertNotIn("lower(", str(country_filter))

    def test_appointment_journal_cap_is_explicit(self):
        self.assertEqual(MAX_APPOINTMENT_JOURNAL_ENTRIES, 1000)

    def test_appointment_reminder_cap_is_explicit(self):
        self.assertEqual(MAX_APPOINTMENT_REMINDERS, 100)

    def test_upcoming_reminders_exposes_next_offset_when_bounded(self):
        db = DatabaseDouble()
        db.query_result.rows = [object(), object(), object()]
        response = Response()

        result = get_upcoming_reminders(response, days=30, limit=2, offset=4, db=db, current_user=type("User", (), {"id": 7})())

        self.assertEqual(len(result), 2)
        self.assertEqual(response.headers["X-Has-More"], "true")
        self.assertEqual(response.headers["X-Next-Offset"], "6")

    def test_reminder_list_uses_deterministic_due_date_tiebreaker(self):
        db = DatabaseDouble()

        get_reminders(active=True, limit=50, offset=0, db=db, current_user=type("User", (), {"id": 7})())

        self.assertEqual(len(db.query_result.ordering), 2)
        self.assertIn("next_due_date", str(db.query_result.ordering[0]))
        self.assertIn("id", str(db.query_result.ordering[1]))


if __name__ == "__main__":
    unittest.main()
