export const siteUrl = new URL(
  process.env.SITE_URL || "https://uni-website-design.vercel.app",
);

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}
