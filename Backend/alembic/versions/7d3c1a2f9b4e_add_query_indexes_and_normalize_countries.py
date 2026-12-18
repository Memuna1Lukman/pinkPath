"""add query indexes and normalize country values

Revision ID: 7d3c1a2f9b4e
Revises: d681cb048841
Create Date: 2026-12-18

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "7d3c1a2f9b4e"
down_revision: Union[str, Sequence[str], None] = "d681cb048841"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Normalize existing data before the application starts writing normalized values.
    op.execute(sa.text("UPDATE profiles SET country = lower(btrim(country))"))
    op.execute(sa.text("UPDATE guideline_rules SET country = lower(btrim(country))"))

    op.create_index(
        "ix_journal_entries_user_entry_date",
        "journal_entries",
        ["user_id", "entry_date", "id"],
        unique=False,
    )
    op.create_index(
        "ix_reminders_user_active_due_date",
        "reminders",
        ["user_id", "active", "next_due_date"],
        unique=False,
    )
    op.drop_index("ix_guideline_rules_country", table_name="guideline_rules")
    op.create_index(
        "ix_guideline_rules_country_min_age",
        "guideline_rules",
        ["country", "min_age", "max_age"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index("ix_guideline_rules_country_min_age", table_name="guideline_rules")
    op.create_index("ix_guideline_rules_country", "guideline_rules", ["country"], unique=False)
    op.drop_index("ix_reminders_user_active_due_date", table_name="reminders")
    op.drop_index("ix_journal_entries_user_entry_date", table_name="journal_entries")
