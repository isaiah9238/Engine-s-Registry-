import json
from pathlib import Path

from pipeline import run


def resp(**kw):
    base = {"vision": "Rename function add to sum_two for clarity.", "status": "SUCCESS",
            "changes": [], "clarification_question": None, "failure_reason": None}
    base.update(kw)
    return json.dumps(base)


def repo(tmp_path: Path) -> Path:
    (tmp_path / "m.py").write_text("def add(a, b):\n    return a + b\n")
    return tmp_path


GOOD = [{"path": "m.py", "language": "python", "content": "def sum_two(a, b):\n    return a + b\n"}]


def test_dry_run_success(tmp_path):
    r = run(resp(changes=GOOD), repo(tmp_path), {"m.py"})
    assert r.ok and r.stage == "dry-run" and "+def sum_two" in r.diff
    assert "def add" in (tmp_path / "m.py").read_text()  # untouched


def test_apply_writes_and_backs_up(tmp_path):
    r = run(resp(changes=GOOD), repo(tmp_path), {"m.py"}, apply=True)
    assert r.written == ["m.py"] and "sum_two" in (tmp_path / "m.py").read_text()
    assert (tmp_path / "m.py.bak").exists()


def test_empty_response(tmp_path):
    assert run("", repo(tmp_path), {"m.py"}).stage == "L1/L2 contract"


def test_success_without_changes(tmp_path):
    r = run(resp(), repo(tmp_path), {"m.py"})
    assert not r.ok and "SUCCESS requires" in r.errors[0]


def test_clarification_needs_question(tmp_path):
    r = run(resp(status="NEEDS_CLARIFICATION"), repo(tmp_path), {"m.py"})
    assert not r.ok


def test_clarification_passthrough(tmp_path):
    r = run(resp(status="NEEDS_CLARIFICATION", clarification_question="Keep the old name as an alias?"),
            repo(tmp_path), {"m.py"})
    assert r.ok and r.stage == "model-status"


def test_path_traversal(tmp_path):
    bad = [dict(GOOD[0], path="../etc/passwd")]
    assert run(resp(changes=bad), repo(tmp_path), {"m.py"}).stage == "L1/L2 contract"


def test_path_outside_allowed(tmp_path):
    other = [dict(GOOD[0], path="other.py")]
    assert run(resp(changes=other), repo(tmp_path), {"m.py"}).stage == "L3 policy"


def test_noop_edit(tmp_path):
    same = [dict(GOOD[0], content="def add(a, b):\n    return a + b\n")]
    assert run(resp(changes=same), repo(tmp_path), {"m.py"}).stage == "L3 policy"


def test_syntax_error_blocks_write(tmp_path):
    broken = [dict(GOOD[0], content="def sum_two(a, b)\n    return a + b\n")]
    r = run(resp(changes=broken), repo(tmp_path), {"m.py"}, apply=True)
    assert r.stage == "L4 code" and "def add" in (tmp_path / "m.py").read_text()


def test_failing_tests_block_write(tmp_path):
    root = repo(tmp_path)
    (root / "test_m.py").write_text("from m import add\ndef test_add():\n    assert add(1, 2) == 3\n")
    r = run(resp(changes=GOOD), root, {"m.py"}, apply=True,
            test_cmd=["python", "-m", "pytest", "-q", "-p", "no:cacheprovider"])
    assert r.stage == "L4 code" and "tests failed" in r.errors[0]


def test_short_vision(tmp_path):
    assert run(resp(vision="ok", changes=GOOD), repo(tmp_path), {"m.py"}).stage == "L1/L2 contract"
