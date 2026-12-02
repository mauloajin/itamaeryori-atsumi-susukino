export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://itamaeryori-atsumi-susukino.vercel.app/sitemap.xml",
  };
}
