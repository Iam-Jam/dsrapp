# Local Setup Steps

These steps are written for a non-programmer.

## 1. Install Laragon

Laragon will run your PHP backend and MySQL database locally.

1. Download Laragon from [https://laragon.org/](https://laragon.org/)
2. Install it using the default options
3. Open Laragon
4. Click `Start All`
5. Make sure these are running:
   - Apache or Nginx
   - MySQL

## 2. Install Node.js LTS

Node.js is needed for the React frontend.

1. Download Node.js LTS from [https://nodejs.org/](https://nodejs.org/)
2. Install it using the default options
3. After installing, restart your computer or restart the terminal

## 3. Install Visual Studio Code

This is the code editor we will use.

1. Download VS Code from [https://code.visualstudio.com/](https://code.visualstudio.com/)
2. Install with default options

Recommended VS Code extensions:

- ES7+ React/Redux snippets
- Tailwind CSS IntelliSense
- PHP Intelephense
- Prettier

## 4. Install Git

Git helps track file changes safely.

1. Download Git from [https://git-scm.com/downloads](https://git-scm.com/downloads)
2. Install using the default options

## 5. Create the local app inside Laragon

Later, after Node.js is installed, we will run:

1. Frontend:
   - install dependencies
   - start the React app
2. Backend:
   - connect PHP to MySQL
   - create the database tables

## 6. Where the code belongs

- `frontend/` is the React app the cashier/admin sees
- `backend/` is the PHP API and MySQL connection
- `backend/database/schema.sql` will hold the database table creation script

## 7. What we will do next together

1. Finish the app structure
2. Install Node.js on your computer
3. Run the frontend locally
4. Create the MySQL database in Laragon
5. Connect frontend and backend
6. Test autosave, reports, and login

