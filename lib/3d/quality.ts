export type QualityTier = 'high' | 'medium' | 'low';

/**
 * Coarse device tiering, decided once. PerformanceMonitor refines DPR at
 * runtime; this decides geometry density, shadows and transmission resolution.
 */
let cached: QualityTier | null = null;

export function detectQuality(): QualityTier {
  if (cached) return cached;
  if (typeof window === 'undefined') return 'medium';
  // QA override: ?tier=high|medium|low
  const forced = new URLSearchParams(window.location.search).get('tier');
  if (forced === 'high' || forced === 'medium' || forced === 'low') return (cached = forced);
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  const saveData = nav.connection?.saveData === true;
  // phones share a small GPU memory budget across every tab: always the light tier
  const phone = coarse && small;
  if (saveData || phone || cores <= 4 || memory <= 3) cached = 'low';
  else if (coarse || small || cores <= 6) cached = 'medium';
  else cached = 'high';
  return cached;
}

/**
 * Pixel ratio per tier, with multisampling on every tier. Phones stop at 1.5×:
 * a full-screen canvas at 2× with multisampling holds enough GPU memory that
 * iOS can drop the context (a black screen). PerformanceMonitor steps the ratio
 * down further only if a device actually struggles.
 */
export const QUALITY = {
  high: { dpr: [1, 2] as [number, number], transmissionScale: 1 },
  medium: { dpr: [1, 1.75] as [number, number], transmissionScale: 0.75 },
  low: { dpr: [1, 1.5] as [number, number], transmissionScale: 0.5 },
};
