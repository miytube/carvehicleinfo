# CarVehicleInfo standalone
- Keep the vehicle utilities in this standalone app; MiyTube links always use absolute public MiyTube URLs so they never become local missing pages.
- Read NHTSA directly in the browser and keep vehicle facts verified; never invent specifications or fluid capacities.
- Reuse the existing Cloud report cache and obd-code-lookup function; browser code must never contain AI credentials or write report rows.
- Bound public video reads and preserve local_id-first video addresses so this site does not download the entire MiyTube archive.
- Serve the production app with the included nginx fallback so nested routes survive a refresh.
- Keep the package source separate from MiyTube's application files so extraction does not alter the original site.
