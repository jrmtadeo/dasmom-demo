# DasMom+ demo

## Run locally

Install dependencies with `npm ci`, then run `npm run start`. The app is a local-only simulation: it does not connect to a backend, send email, use Google sign-in, or load live patient data.

### Demo accounts

| Role | Username | Password |
| --- | --- | --- |
| Admin | `admin@dasmom.demo` | `Demo123!` |
| CHO Personnel | `cho.personnel@dasmom.demo` | `Demo123!` |
| Station Staff | `staff@dasmom.demo` | `Demo123!` |
| Mother | `mother@dasmom.demo` | `Demo123!` |

The staff login screen lists Admin, CHO Personnel, and Station Staff credentials with one-click autofill. The mother login screen displays and autofills the Mother account.

Patient records, visits, inventory, report templates, and supported edits use fictional sample data saved in this browser's local storage. Clearing this site's local storage restores the starter sample data. Reset-password, email, and AI responses are simulated; Google sign-in is unavailable.

There is no Supabase connection, database, edge-function backend, or row-level security (RLS) in this demo. Role and permission behavior is simulated in the browser and is not a security boundary; do not use real or sensitive data.

This is a UI demonstration only. Do not enter real patient information or use it for clinical decisions.
