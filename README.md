# InvestoXpert

Next.js homepage for a real estate advisory business.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` and `npm start` for a production build.
Run `npm run lint` for lint checks.

## Data and consultations

Homepage content is maintained in `src/data/homepage.ts`. Project search filters the
available sample collection. Rental and commercial inventory and a live AI service
are not connected.

Consultation submissions are saved to `.data/consultations.jsonl` on the server.
This requires a writable, persistent filesystem. For a hosted deployment, connect
the consultation route to your database or CRM and establish a retention policy
before collecting real customer information.
