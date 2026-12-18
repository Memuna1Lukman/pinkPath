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
from raw.schemas import PostProfile


class QueryDouble:
    def __init__(self):
        self.criteria = ()

    def filter(self, *criteria):
        self.criteria = criteria
        return self

    def all(self):
        return []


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


if __name__ == "__main__":
    unittest.main()
