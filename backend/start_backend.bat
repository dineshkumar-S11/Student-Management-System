@echo off
cd /d "%~dp0"
if not exist ".env" (
  echo backend\.env is missing.
  echo Run: python setup_database.py
  pause
  exit /b 1
)
if not exist ".venv" (
  py -3.12 -m venv .venv
)
call .venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
python app.py
pause
