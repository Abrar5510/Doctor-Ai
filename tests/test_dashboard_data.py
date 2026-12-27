"""The dashboard CSV loader returns typed values without pandas."""

from src.api.dashboard_routes import load_csv_data


def test_csv_numbers_are_typed_and_blanks_stay_empty_strings():
    case = load_csv_data("sample_patient_cases.csv")[0]
    assert isinstance(case["patient_age"], int)
    assert isinstance(load_csv_data("diagnoses_data.csv")[0]["confidence_score"], float)
    assert load_csv_data("missing.csv") == []
