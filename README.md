# offON media — Client Growth Portal

A responsive brand-matched website prototype with:
- offON media landing page and service cards
- client mobile-number login flow
- daily / weekly / monthly dashboard views
- sample growth metrics and chart
- production integration notes for SMS OTP and Google Sheets

## Run
Open `index.html` in a browser, or serve this folder with any static server.

## Preview login
Enter any valid 10-digit Indian mobile number and use OTP `123456`.
This is **demo-only**. It does not send an SMS and does not provide real client security.

## Connect real client data
The frontend is intentionally not connected to a private Google Sheet yet. For production:
1. Implement phone OTP verification with Firebase Phone Auth or an SMS OTP provider.
2. Verify the OTP on a backend and create a secure session.
3. Connect Google Sheets from the backend using a service account / Google Sheets API.
4. Backend derives the client from the verified session and filters rows by registered phone.
5. Expose only aggregated report data from an authenticated API such as `/api/client/report?period=weekly`.

Suggested sheet columns:
`client_phone | date | reach | enquiries | calls | profile_visits | google_maps_pct | whatsapp_pct | website_pct`

Never place Google service-account keys in browser JavaScript or expose a private client sheet as a public CSV.

## Brand
Uses the supplied offON media brand palette:
- Deep Navy `#0F294A`
- Royal Tech Blue `#1428A0`
- Vibrant Orange `#FF6B00`
- Slate Grey `#475569`
- Crisp Off-White `#F8FAFC`
