"""enforce normalized guideline country values

Revision ID: 8a4e1c6b2d90
Revises: 7d3c1a2f9b4e
Create Date: 2026-12-18

"""
from typing import Sequence, Union

from alembic import op


revision: str = "8a4e1c6b2d90"
down_revision: Union[str, Sequence[str], None] = "7d3c1a2f9b4e"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_check_constraint(
        "ck_guideline_rules_country_normalized",
        "guideline_rules",
        "country = lower(btrim(country))",
    )


def downgrade() -> None:
    op.drop_constraint(
        "ck_guideline_rules_country_normalized",
        "guideline_rules",
        type_="check",
    )
