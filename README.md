# Espacio Mujer

Website for **Espacio Mujer**, a gynecology clinic focused on regenerative and functional medicine and fractional CO₂ laser treatments. Final project for the Full Stack Web Development diploma.

**Live demo: [https://espacio-mujer.vercel.app/](https://espacio-mujer.vercel.app/)**

The site content is in Spanish (patients in Argentina); the code is in English.

## Admin demo access

To create, edit and delete treatments, go to `/login` (or the "Acceso administración" link in the footer):

- User: `admin`
- Password: `admin`

## Features

- Multi-page navigation with React Router DOM (Home, Treatments, Contact, Login, 404).
- Data fetched from a public REST API, with loading and error states.
- Full CRUD for treatments (create, read, update, delete with confirmation), restricted to the admin.
- Contact form with validation, success confirmation and error handling.
- Direct phone link and WhatsApp button with a prefilled message.
- Responsive design (mobile first).

## Tech stack

- React (Hooks), JavaScript and Vite
- React Router DOM
- CSS (variables, Flexbox, Grid)
- [MockAPI](https://mockapi.io/) as the REST API for treatments
- [Web3Forms](https://web3forms.com/) to send the contact form emails
- [Vercel](https://vercel.com/) for hosting

## Run locally

Requires Node.js and npm.

```bash
git clone https://github.com/almironbechert-web/TP-Final-Espacio-Mujer
cd <project-folder>
npm install
npm install react-router-dom
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

The `.env` file is included on purpose so the project works right after cloning. It only holds public demo values (MockAPI URL, Web3Forms public key and the demo admin credentials), no secrets.

## Deployment

Deployed on Vercel from the `main` branch. `vercel.json` rewrites every route to `index.html`, so React Router works on direct access and refresh.

## Known limitations

- The admin login is simulated: it only hides the admin options in the interface and does not protect the API. MockAPI has no authentication, so only sample data is used. A backup of the data is in `docs/treatments.seed.json`.
- Contact form messages go to a test inbox, and the free Web3Forms plan does not send an automatic confirmation to the sender.

## Author

Gabriel Almirón