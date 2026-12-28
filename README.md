# Triplicane FC

A static, interactive prototype for local sports sessions.

## Run locally
Open `index.html` in a modern browser, or run a static server in this folder:

```bash
python -m http.server 8080
```

Then visit http://localhost:8080.

## Deploy to Vercel
Import this folder/repository as a new Vercel project. Framework preset: **Other**; build command: leave blank; output directory: `.`.

## Included
- Explore upcoming Football, Badminton and Pickleball sessions
- Host/edit session form with explicit labels and red required markers
- Start/end time dropdown picker; total cost, people and calculated per-head amount
- UPI ID, mobile number or QR upload preview; cash option
- Join by name, participant list and payment status
- My Sessions with Upcoming (only when non-empty) and Previous (collapsed by default)
- Participant/payment management, cancel and close actions

## Important limitations
This version stores data in the browser's localStorage. It is a working single-device prototype, not a multi-user production service. Different users/devices do not share sessions. Real shared hosting requires a Supabase project, authentication/host permissions, database schema and deployment environment variables. Payment statuses are manually set by the host; no payment gateway is connected.
