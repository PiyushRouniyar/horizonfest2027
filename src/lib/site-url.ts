/**
 * Resolves the canonical base URL across local development, Vercel previews,
 * Vercel production domains, and optional custom domain env configuration.
 */
export function getSiteUrl(): string {
  const customUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (customUrl) {
    return customUrl.replace(/\/+$/, "");
  }

  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProdUrl) {
    return `https://${vercelProdUrl}`;
  }

  const vercelPreviewUrl = process.env.VERCEL_URL?.trim();
  if (vercelPreviewUrl) {
    return `https://${vercelPreviewUrl}`;
  }

  return "http://localhost:3000";
}
