@echo off
setlocal
title Lancement DriveConnect Cameroun

:start
cls
echo.
echo  =======================================================
echo   DRIVECONNECT CAMEROUN - ASSISTANT DE LANCEMENT
echo  =======================================================
echo.
echo  [1/3] Verification de l'environnement...

REM Check Node.js
call node --version >nul 2>&1
if %errorlevel% neq 0 (
    color 4F
    echo.
    echo  [ERREUR CRITIQUE] Node.js n'est pas installe.
    echo.
    echo  Pour utiliser cette application, vous devez installer Node.js :
    echo  1. Allez sur https://nodejs.org
    echo  2. Telechargez la version "LTS"
    echo  3. Installez-la, puis relancez ce fichier.
    echo.
    pause
    exit /b
)
echo  OK: Node.js est present.

echo.
echo  [2/3] Verification des dependances...
if not exist "node_modules" (
    echo  Installation des modules necessaires (premiere fois)...
    echo  Cela peut prendre 1 a 2 minutes...
    call npm install
    if %errorlevel% neq 0 (
        color 4F
        echo.
        echo  [ERREUR] L'installation a echoue.
        echo  Verifiez votre connexion internet.
        echo.
        pause
        exit /b
    )
) else (
    echo  OK: Modules deja installes.
)

echo.
echo  [3/3] Demarrage de l'application...
echo.
echo  -------------------------------------------------------
echo  L'application va s'ouvrir dans votre navigateur.
echo  Gardez cette fenetre ouverte tant que vous l'utilisez.
echo  -------------------------------------------------------
echo.

REM Start Vite
call npm run dev

if %errorlevel% neq 0 (
    color 6F
    echo.
    echo  [ATTENTION] Le serveur s'est arrete de maniere inattendue.
    echo.
    pause
)
