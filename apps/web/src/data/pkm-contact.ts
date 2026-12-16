/**
 * PKM Consultants company and contact details: the one place to change them.
 * Used by the footer, mobile menu, Contact/About pages, legal pages and
 * structured data (JSON-LD).
 */
export const PKM_COMPANY = {
  name: "PKM Consultants",
  foundingYear: 2019,
  founder: {
    name: "Pk. Murugesan",
    role: "Proprietor",
    experienceYears: 17,
    linkedin: "https://www.linkedin.com/in/murugesan-pkm/",
  },
};

const GMAIL = {
  label: "pkm.pheconsultants@gmail.com",
  href: "mailto:pkm.pheconsultants@gmail.com",
};

const PROJECTS_EMAIL = {
  label: "projects@pkmconsultants.in",
  href: "mailto:projects@pkmconsultants.in",
};

export const PKM_CONTACT = {
  phone: {
    label: "+91 93606 30095",
    href: "tel:+919360630095",
    /** E.164 form for structured data */
    e164: "+91-9360630095",
  },
  /** Main address: legal pages and structured data (JSON-LD) */
  email: GMAIL,
  /** Every address, listed wherever the site shows email */
  emails: [GMAIL, PROJECTS_EMAIL],
  linkedin: PKM_COMPANY.founder.linkedin,
  /** Postal address, line by line */
  addressLines: [
    "Plot No. 34, Rayal Castle Phase 1",
    "Kolapancheri, Poonamallee Taluk",
    "Thiruvallur District, Chennai 600 072",
  ],
  /** Structured address for JSON-LD */
  address: {
    streetAddress: "Plot No. 34, Rayal Castle Phase 1, Kolapancheri",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600072",
    addressCountry: "IN",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Rayal+Castle%2C+Kolapancheri%2C+Poonamallee%2C+Chennai+600072",
};
