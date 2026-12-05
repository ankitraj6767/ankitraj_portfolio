export const title = "Ankit Raj | Backend & Full-Stack Engineer";
export const description = "Software Engineer at Blue Yonder and NIT Silchar graduate. Explore Ankit Raj’s work in Java, Spring Boot, distributed systems, and independent software products.";
export function getSiteUrl() {
  const url = process.env.PORTFOLIO_SITE_URL || (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "http://localhost:3000");
  return new URL(url);
}
export const navigation = [
  ["Home", "/"], ["Projects", "/projects"], ["Experience", "/experience"], ["Architecture", "/architecture"], ["Journal", "/writing"], ["About", "/about"], ["Skills", "/skills"], ["Achievements", "/achievements"], ["GitHub", "/github"], ["Developer lab", "/lab"], ["Résumé", "/resume"], ["Contact", "/contact"],
] as const;
