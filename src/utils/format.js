export const asList = (v) => (Array.isArray(v) ? v : v ? [v] : [])

// "Dynamic Solution Innovators (DSi)" -> "DSi"
export const shortOrg = (org = '') => org.match(/\(([^)]+)\)\s*$/)?.[1] ?? org

// "https://www.linkedin.com/in/srayhan/" -> "linkedin.com/in/srayhan"
export const prettyUrl = (url = '') => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

// "ToToCompany — Travel & Flight Booking Platform" -> ["ToToCompany", "Travel & Flight Booking Platform"]
export const splitTitle = (title = '') => {
  const [name, ...rest] = title.split(/\s[—–-]\s/)
  return [name, rest.join(' — ')]
}
