@echo off
echo SkyLine Travel - Local Server
echo Open: http://localhost:5500
echo.
cd /d "%~dp0"
python -m http.server 5500 2>nul || py -m http.server 5500 2>nul || (
  echo Install Python or open index.html directly - images are local in assets/images/
  pause
)
