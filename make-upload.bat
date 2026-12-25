@echo off
rem Builds the upload folder for Cloudflare Pages (see make-upload.mjs).
cd /d "%~dp0"
node make-upload.mjs
pause
