"""Drop standalone user indexes covered by composite query indexes.

Revision ID: 9c7e2a1d4f60
Revises: 8a4e1c6b2d90
"""

from alembic import op


revision = "9c7e2a1d4f60"
down_revision = "8a4e1c6b2d90"
branch_labels = None
depends_on = None


def upgrade():
    op.drop_index("ix_reminders_user_id", table_name="reminders")
    op.drop_index("ix_journal_entries_user_id", table_name="journal_entries")


def downgrade():
    op.create_index("ix_reminders_user_id", "reminders", ["user_id"])
    op.create_index("ix_journal_entries_user_id", "journal_entries", ["user_id"])
