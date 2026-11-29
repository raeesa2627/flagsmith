import flagsmith from '@flagsmith/flagsmith'

export const FLAG_NAME = 'landing_headline'
export const CONVERSION_EVENT = 'analyze_clicked' // must match the metric's event name exactly
export const CONTROL_HEADLINE = 'Get your ATS score in 10 seconds'
export const VARIANT_B_HEADLINE = 'Find out why recruiters are rejecting your resume'

// Stable anonymous identity so a visitor always sees the same version.
export function getVisitorId() {
  try {
    let id = localStorage.getItem('rr_visitor_id')
    if (!id) {
      id = 'visitor_' + crypto.randomUUID()
      localStorage.setItem('rr_visitor_id', id)
    }
    return id
  } catch {
    return 'visitor_' + Math.random().toString(36).slice(2)
  }
}

export async function initFlagsmith() {
  await flagsmith.init({
    environmentID: import.meta.env.VITE_FLAGSMITH_ENVIRONMENT_KEY,
    enableEvents: true,
  })
  await flagsmith.identify(getVisitorId())
  return flagsmith
}

export { flagsmith }
