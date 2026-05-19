STEP 1 — Create Project Folder
Open terminal:
mkdir server-monitor-dashboard
cd server-monitor-dashboard

STEP 2 — Create Backend
mkdir backend
cd backend
npm init -y

STEP 3 — Install Backend Packages
npm install express cors systeminformation

What is systeminformation?
A Node package that reads:
    CPU
    RAM
    disk
    OS
    uptime from the system.

STEP 4 — Create server.js
Create file:
backend/server.js
run cmd: node server.js

//frontend
STEP 1 — Go Back to Root Folder
Open new terminal.
From backend folder:
cd ..
Now you should be inside:
server-monitor-dashboard

STEP 2 — Create React Frontend
Run:
npx create-react-app frontend
It takes few minutes.

STEP 3 — Enter Frontend Folder
cd frontend

STEP 4 — Install Axios
Axios helps React call backend APIs.
npm install axios

STEP 5 — Open React App
Start frontend:
npm start

Browser opens:
http://localhost:3000
Default React page appears.

==========================================
Phase 2 — Push Project to GitHub
Create repo in GitHub

Example repo name:

server-monitor-dashboard
Initialize Git

From project root:

git init
git add .
git commit -m "Initial Commit"
Connect GitHub Repo
git branch -M main

git remote add origin YOUR_REPO_URL

git push -u origin main