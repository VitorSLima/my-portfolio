const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const siteConfig = {
  name: "Vitor Lima",
  fullName: "Vitor dos Santos Lima",
  role: "Software Engineer",
  email: "dev.vitorlima@gmail.com",
  github: "https://github.com/VitorSLima",
  linkedin: "https://www.linkedin.com/in/vitors-lima/",
  siteUrl: vercelUrl ?? "https://vitorlima.dev",
  metadataBaseUrl: vercelUrl ?? "http://localhost:3000",
} as const;
