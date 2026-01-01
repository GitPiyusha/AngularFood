# FoodMenu

Monorepo containing a simple Node.js backend and an Angular frontend for a food menu app.

Repository structure

- food-backend/ — Express backend that stores food items and uploaded images
- food-card/ — Angular frontend (UI) for adding and viewing food cards

Quick start

1. Start the backend:

   - See [food-backend/README.md](food-backend/README.md) for setup and run instructions.

2. Start the frontend:

   - See [food-card/README.md](food-card/README.md) for setup and run instructions.

Notes

- Backend listens on `http://localhost:3000` by default.
- Frontend expects the backend at `http://localhost:3000/api/foods` (see `src/app/services/food.service.ts`).
- Make sure MySQL is available and the `food_app` database/table exists (backend is configured with credentials in `food-backend/server.js`).
