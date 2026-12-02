import "./google-name.css";
import "./globals.css";

const siteUrl = "https://itamaeryori-atsumi-susukino.vercel.app";
const title = "板前料理 渥美｜すすきの 和食 Omakase restaurant";
const description =
  "札幌・すすきの駅徒歩3分の日本料理店、板前料理 渥美。北海道の旬の魚介、鮪叩き、北寄素焼き、酒焼き、旬のおまかせコースをご案内。営業時間17:00〜23:00、電話011-212-1603。";

const originalMetadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    siteName: title,
    title,
    description:
      "北海道の旬を、板前の手仕事で。すすきの駅徒歩3分の日本料理・おまかせ料理店。",
    images: [{ url: "/og.jpg", width: 1536, height: 1024, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "すすきの駅徒歩3分。旬の魚介とおまかせ料理を味わう日本料理店。",
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

export const metadata = {...originalMetadata, title:"板前料理 渥美", openGraph:{...originalMetadata.openGraph,title:"板前料理 渥美"},twitter:{...originalMetadata.twitter,title:"板前料理 渥美"}};
