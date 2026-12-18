# MotoCare Mobile

Expo SDK 58 / React Native customer app connected directly to the Laravel API in `../motocare-api`. There is no mock fallback. Existing files under `src/data` are unused design fixtures and are not imported by the app service layer.

## Run

Use Node 22.13+ or 24.3+ (see `.nvmrc`), then:

```sh
npm ci
npm start
```

Run the API with `php artisan serve --host=0.0.0.0 --port=8000`. The API base URL defaults to port 8000 on the Expo Metro host for Expo Go, the browser host on web, or localhost / Android emulator host otherwise. For an installed build, remote backend, tunnel, or custom port, create `.env.local`:

```dotenv
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.10:8000/api/v1
```

Use your Mac's current LAN IP for a physical device, on the same network; use an HTTPS URL for a deployed backend. Reload the app after changing the environment. This variable is a public URL, never a database password or Supabase secret. The app talks only to Laravel.

Sign in with a **customer** account or register a new one. Staff accounts use the Laravel dashboard. First registration and password changes require at least 10 characters. Old mock sessions are discarded automatically.

## Data flow

`src/services/http.ts` sends Sanctum bearer tokens, unwraps the `{ success, message, data }` envelope, handles validation and expired sessions, and fetches all pages of customer lists. `adapters.ts` converts Eloquent snake_case, numeric IDs, decimal amounts and backend statuses to screen models. Screens refresh on focus and pull-to-refresh. Returning to the same screen keeps its loaded data visible while refreshing; changing account or query hides the previous results immediately. Booking submission rechecks slot availability and sends the actual `booking_slot_id`; Laravel enforces capacity transactionally.

The home screen previews up to four vehicles, six services and three active branches. Each section shows loading cards during its first fetch, a useful empty card when the list is empty, and its own retry when fetching fails. An empty vehicle list links directly to adding a vehicle. One failed section does not hide the other sections, and pull-to-refresh remains active until all home requests settle.

Vehicles require the series/brand, model, plate, year, engine number and frame number. Category chips come from the backend. Profile/default branch, review, notifications, reminders, service history, invoice and payment history use real endpoints.

Payments are received and recorded by staff in the dashboard. The mobile app displays invoices and their updated payment status. No payment gateway or automatic online charge is implemented. Password reset uses Laravel email links and requires a working mail configuration for actual delivery.

## Verify

```sh
npm run typecheck
npm run lint
npm test
npx expo export --platform web
```

Tests cover Laravel response envelopes, pagination, numeric/decimal adapters, payloads, unavailable slots, token expiry, customer-only login, home section loading/empty/error cards, screen refocus, account/query isolation, and async response ordering.

## Brand assets

The supplied logo is kept unchanged at `assets/brand/logo.png`. `BrandLogo` displays it with a light backing so the dark gear remains visible on the dark theme. Authentication screens and the home hero use this component. App icons, Android adaptive foreground, web favicon, and native splash are configured in `app.json`.

To regenerate platform sizes after replacing the source logo, run `node scripts/prepare-brand-assets.cjs`. This uses the existing Expo asset utilities and does not redraw the logo. iOS and Android launcher/splash changes require a new native build; Expo Go does not fully preview the standalone splash.
