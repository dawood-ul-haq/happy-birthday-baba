# Happy Birthday Baba ❤️

A small cinematic birthday experience built with React, Vite, Tailwind CSS, Framer Motion, and an Express REST API. Birthday copy and the six photo paths are centralized in `frontend/src/data/birthday.js`. API greeting fields can be configured in `backend/.env`.

## Run locally

1. Install frontend dependencies:
   ```sh
   cd frontend
   npm install
   npm run dev
   ```
2. In another terminal, install and start the API:
   ```sh
   cd backend
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173`.

The frontend uses `http://localhost:3001` by default. Copy `frontend/.env.example` to `frontend/.env` to override `VITE_API_BASE_URL`. Copy `backend/.env.example` to `backend/.env` to configure the API port, allowed development origins, and birthday endpoint fields. Restart Vite after changing its environment variables.

## Personalize the experience

- Replace `name`, `greeting`, `intro`, `letter`, `wish`, and `finalMessage` in `frontend/src/data/birthday.js`.
- Add your own photos as `frontend/public/images/photo1.jpg` through `photo6.jpg`. Missing images display a designed placeholder rather than a generated photo.
- The birthday music is stored at `frontend/public/audio/nastelbom-happy-birthday-471481.mp3`. It starts when the visitor opens the surprise, plays continuously on a loop, and uses medium volume. There are no audio controls on the page.
- `GET /api/health` returns API health. `GET /api/birthday` returns the configurable name, greeting, and message. The frontend safely uses local copy if the API is unavailable.

## Production builds

Run `npm run build` in `frontend` to create the static site in `frontend/dist`. Start the API with `npm start` in `backend`. Set `VITE_API_BASE_URL` to the deployed API origin at build time and set `CORS_ORIGIN` to the deployed frontend origin on the API.
