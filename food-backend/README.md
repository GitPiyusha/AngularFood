# food-backend

Simple Express backend for the FoodMenu app.

Features

- REST API to add, list, and delete food items.
- Image upload support (stored in `uploads/`).
- MySQL used for storage.

Prerequisites

- Node.js and npm
- MySQL server

Install

```bash
cd food-backend
npm install
```

Database

The server expects a MySQL database named `food_app` and a `foods` table. Example SQL to create them:

```sql
CREATE DATABASE IF NOT EXISTS food_app;
USE food_app;

CREATE TABLE IF NOT EXISTS foods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  description TEXT,
  image VARCHAR(255),
  type VARCHAR(100)
);
```

Configuration

- Default DB connection and credentials are in `server.js` (host, user, password, database). Update those values to match your environment.

Run

Start the server directly:

```bash
node server.js
```

The server runs on `http://localhost:3000` and exposes the API at `/api/foods`.

Notes

- Uploaded images are saved to the `uploads/` folder (ensure this folder exists and is writable).
- If you prefer an npm script, add a `start` script to `package.json` like:

```json
"scripts": {
  "start": "node server.js"
}
```
