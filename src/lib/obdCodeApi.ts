/** Check Engine Codes: reads the saved report first, and asks the backend to write one only when none is saved. */
import { supabase } from '@/lib/cloud';
export interface ObdReport {
 code: string; title: string; severity: string; vehicle_label: string | null; vehicle_slug: string;
 common_causes: unknown; diagnostic_steps_markdown: string | null; diy_difficulty: number | null;
 estimated_diy_cost: string | null; estimated_shop_cost: string | null; repair_component: string | null;
 requires_certified_shop: boolean; shop_verdict_reason: string | null;
}
import { obdCacheSlug, type ObdVehicleRef } from '@/lib/obdCodes';



export async function fetchObdReport(code: string, vehicle: ObdVehicleRef | null): Promise<ObdReport> {
  const saved = await supabase.from('obd_codes_cache').select('*').eq('code', code).eq('vehicle_slug', obdCacheSlug(vehicle)).maybeSingle();
  if (saved.data) return saved.data;

  const { data, error } = await supabase.functions.invoke('obd-code-lookup', {
    body: vehicle ? { code, year: vehicle.year, make: vehicle.make, modelSlug: vehicle.modelSlug } : { code },
  });
  if (error) {
    const details = await (error as { context?: Response }).context?.json?.().catch(() => null);
    throw new Error(details?.error || 'The report for that code could not be loaded. Please try again.');
  }
  if (!data?.report) throw new Error('The report for that code could not be loaded. Please try again.');
  return data.report as ObdReport;
}
