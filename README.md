# CarVehicleInfo — standalone Coolify package

This is the existing MiyTube vehicle utility extracted into a small standalone site. MiyTube itself is unchanged.

## What is included
- Garage homepage, year/make/model and VIN finder.
- Vehicle guide: Specs, Fluids, Repairs, Tires & Maintenance, Safety & Recalls, Shops & Insurance.
- Check Engine Codes navigation, ten common chips, generic and vehicle-specific reports.
- Public MiyTube repair video links/player and code-tagged upload links.
- NHTSA browser requests; no extra vehicle database or duplicated media.

## The lowest-cost starting arrangement
Coolify hosts the pages. Existing Lovable Cloud still serves saved code reports and the public repair video catalogue. The existing `obd-code-lookup` function remains responsible for uncached AI reports. No AI credentials or private Cloud keys are included. `.env.production` has only the existing publishable browser connection. This is NOT a migration away from Cloud; uncached code reports can still incur AI usage. Existing store links are not affiliate links.

## Deploy in Coolify
1. Extract this ZIP locally; upload its CONTENTS to a new GitHub repository (not inside an extra nested directory). Include hidden `.env.production` and `.dockerignore`; neither contains private credentials.
2. In Coolify, create a resource from that repository and choose **Dockerfile** as the build pack. Dockerfile location: `/Dockerfile`; build context: `/`; exposed port: `80`.
3. Deploy. First check its temporary URL: `/`, `/codes/P0420`, and `/car-vehicle-info/2019/honda/Civic?tab=fluids`. Reload the nested pages too.
4. Add your real domain with HTTPS in Coolify. Point its DNS to your Contabo server according to Coolify's displayed domain checks. No domain or DNS has been changed by this package.
5. Optionally set `VITE_SITE_URL=https://YOUR-REAL-DOMAIN` in `.env.production` before deployment for canonical URLs. Without it, the site uses the current origin.

The included nginx configuration supports nested page reloads. Do not replace it with a server that returns 404 for `/codes/P0420`.

## Local checks
Install Bun, then `bun install --frozen-lockfile`, `bun test`, `bun run build`, `bun run dev` (port 8081).

## Remaining work
The owner must supply/choose the repository, Coolify access and domain before deployment can be verified there. Affiliate setup and further maintenance/layout work are later steps, not included as invented data. Insurance amounts and unverified fluid capacities are deliberately not fabricated. NHTSA availability and coverage can vary.

## Verification included with this delivery
19 vehicle/OBD rule tests passed; production compilation and TypeScript checks passed. Browser checks covered the homepage photo, four topic buttons, vehicle guide tabs, ZIP-code links, existing saved P0420 report, external MiyTube destinations, nested-page reloads, and a 390px phone layout. No new AI report was generated for these checks. The Docker image itself was not run here (Docker is unavailable); verify the first Coolify deployment before changing DNS. A real matching OBD repair video was not available to exercise its player. The public video query is bounded to recent repair clips plus code-named clips; the Browse links access the full MiyTube catalogue.
