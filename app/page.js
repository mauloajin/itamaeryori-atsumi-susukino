const siteUrl = "https://itamaeryori-atsumi-susukino.vercel.app";
const formalName = "板前料理 渥美｜すすきの 和食 Omakase restaurant";
const storeName = "板前料理 渥美";
const romanizedName = "Itamaeryori Atsumi";
const phone = "011-212-1603";
const address = "北海道札幌市中央区南5条西4丁目1-18 ニュー美松ビル5階";
const officialUrl = "https://atsumi-sapporo.com/";
const menuUrl = "https://atsumi-sapporo.com/menu/";
const reserveUrl = "https://www.hotpepper.jp/strJ004444015/";
const tabelogUrl = "https://tabelog.com/hokkaido/A0101/A010103/1056169/";
const supportUrl = "https://chusho.center.sec.or.jp/fund/construction/company5/";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${storeName} ${address}`)}`;

const faqs = [
  {
    q: "板前料理 渥美はどこにありますか？",
    a: `${address}にあります。地下鉄すすきの駅5番出口から徒歩3分です。`,
  },
  {
    q: "営業時間と定休日は？",
    a: "公式サイトの店舗情報では17:00〜23:00、定休日は日曜日です。日曜日は事前予約について相談できます。臨時休業もあるため、来店前に公式の新着情報または電話でご確認ください。",
  },
  {
    q: "予約はできますか？",
    a: `電話（${phone}）または予約サイトから予約できます。おまかせコースの内容、人数、日曜日の利用は店舗へ直接ご相談ください。`,
  },
  {
    q: "どのような料理を楽しめますか？",
    a: "北海道の魚介を中心とした日本料理です。鮪叩き、北寄素焼き、鰈酒焼き、のどぐろ酒焼き、お造り、焼き物、揚げ物、寿司や雑炊などが公式メニューで案内されています。仕入れにより内容は変わります。",
  },
  {
    q: "おまかせコースの料金は？",
    a: "公式メニューでは、旬の食材を使ったおまかせコースを8,800円と11,000円で案内しています。その日の仕入れで内容が変わり、希望は相談できます。最新の内容と料金は予約時に店舗へご確認ください。",
  },
  {
    q: "席の種類と席数は？",
    a: "公式サイトでは全16席で、カウンター6席とテーブル10席です。個室はありません。貸切は人数を含め事前に店舗へご相談ください。",
  },
  {
    q: "駐車場はありますか？",
    a: "専用駐車場はありません。公式サイトでは近隣のコインパーキングまたはジャンボ1000の利用を案内しています。",
  },
  {
    q: "支払い方法は？",
    a: "公式サイトではクレジットカード利用可、電子マネー利用不可と案内されています。利用できるカードブランドは会計前に店舗へご確認ください。",
  },
  {
    q: "Can I reserve Itamaeryori Atsumi?",
    a: "Yes. Call +81-11-212-1603 or use the linked reservation service. The restaurant is about a three-minute walk from Susukino Station Exit 5. Please confirm current hours and course details when booking.",
  },
];

const areasJa = [
  "板前料理 渥美", "板前料理渥美", "渥美 すすきの", "札幌", "札幌市", "札幌市中央区",
  "すすきの", "すすきの駅", "すすきの駅5番出口", "南5条西4丁目", "南五条西四丁目",
  "ニュー美松ビル", "豊水すすきの", "狸小路", "大通", "中島公園", "北海道", "札幌旅行",
];
const intentsJa = [
  "日本料理", "和食", "板前料理", "割烹料理", "海鮮料理", "おまかせ料理", "おまかせコース",
  "ディナー", "夜の食事", "北海道の魚介", "旬の食材", "お造り", "刺身", "鮪叩き", "北寄素焼き",
  "鰈酒焼き", "のどぐろ酒焼き", "きんき塩焼き", "寿司", "雑炊", "日本酒", "剣菱",
  "カウンター席", "テーブル席", "16席", "個室なし", "貸切相談", "電話予約", "ネット予約",
  "予約方法", "営業時間", "17時開店", "定休日", "日曜予約相談", "アクセス", "駅徒歩3分",
  "住所", "電話番号", "カード利用可", "電子マネー不可", "駐車場なし", "コインパーキング",
  "ニュー美松ビル5階", "旬のおまかせ8800円", "旬のおまかせ11000円", "料理店案内",
];
const relatedJa = areasJa.flatMap((area) => intentsJa.map((intent) => `${area} ${intent}`));

const areasEn = [
  "Itamaeryori Atsumi", "Itamae Ryori Atsumi", "Atsumi Susukino", "Susukino", "Susukino Station",
  "near Susukino Station", "Susukino Exit 5", "Sapporo", "Sapporo City", "Chuo Ward Sapporo",
  "Minami 5 Nishi 4", "New Mimatsu Building", "near Tanukikoji", "near Odori", "Hokkaido",
  "dinner in Sapporo", "Sapporo travel dining", "central Sapporo",
];
const intentsEn = [
  "Japanese restaurant", "Japanese cuisine", "kappo restaurant", "omakase restaurant", "omakase course",
  "seasonal omakase", "seafood restaurant", "Hokkaido seafood", "seasonal fish", "Japanese dinner",
  "local dining", "sashimi", "tuna tataki", "grilled surf clam", "grilled fish", "Japanese sake",
  "counter seating", "table seating", "sixteen seats", "no private room", "group reservation inquiry",
  "restaurant reservation", "online reservation", "phone reservation", "opening hours", "open from 5 pm",
  "Sunday reservation inquiry", "directions", "three minute walk", "address", "phone number",
  "credit card accepted", "no electronic money", "no private parking", "near coin parking",
  "New Mimatsu Building fifth floor", "seasonal tasting menu", "8800 yen omakase", "11000 yen omakase",
  "Japanese food guide", "where to eat in Susukino", "dinner near station", "Sapporo restaurant booking",
  "Japanese seafood dinner", "Hokkaido dining guide", "traditional Japanese cooking",
];
const relatedEn = areasEn.flatMap((area) => intentsEn.map((intent) => `${area} ${intent}`));

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteUrl}/#restaurant`,
  name: formalName,
  alternateName: [storeName, "板前料理渥美", romanizedName, "Itamae Ryori Atsumi"],
  url: siteUrl,
  description:
    "札幌・すすきので、北海道の旬の魚介と板前の手仕事を生かした日本料理、おまかせ料理を提供する店。",
  telephone: "+81-11-212-1603",
  address: {
    "@type": "PostalAddress",
    streetAddress: "南5条西4丁目1-18 ニュー美松ビル5階",
    addressLocality: "札幌市中央区",
    addressRegion: "北海道",
    addressCountry: "JP",
  },
  servesCuisine: ["日本料理", "和食", "板前料理", "海鮮料理", "Omakase", "Japanese"],
  priceRange: "¥¥¥",
  acceptsReservations: reserveUrl,
  paymentAccepted: "Credit cards; electronic money not accepted",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "17:00",
      closes: "23:00",
    },
  ],
  hasMenu: menuUrl,
  sameAs: [officialUrl, reserveUrl, tabelogUrl, mapUrl, supportUrl],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionTitle({ index, en, children, light = false }) {
  return (
    <div className={`section-title${light ? " light" : ""}`}>
      <span className="section-index">{index}</span>
      <p className="eyebrow">{en}</p>
      <h2>{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${storeName} トップ`}>
          <span className="brand-jp">板前料理 渥美</span>
          <span className="brand-en">ITAMAERYORI ATSUMI · SUSUKINO</span>
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#story">渥美について</a>
          <a href="#cuisine">料理</a>
          <a href="#course">おまかせ</a>
          <a href="#information">店舗情報</a>
          <a href="#access">アクセス</a>
          <a className="nav-reserve" href={reserveUrl} target="_blank" rel="noreferrer">ご予約 <Arrow /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero refreshHero" aria-labelledby="hero-title"><img className="refreshHeroPhoto" src="/images/refresh-hero.jpg" alt="板前料理渥美の店舗写真" width="1179" height="1003" fetchPriority="high" />
          <div className="hero-art" aria-hidden="true">
            <span className="moon" />
            <span className="ink-stroke one" />
            <span className="ink-stroke two" />
            <span className="gold-thread" />
            <span className="seal">渥</span>
          </div>
          <div className="hero-copy">
            <p className="hero-kicker">札幌・すすきの　日本料理／板前料理／おまかせ</p>
            <h1><small>板前料理</small>渥美<small>ITAMAERYORI ATSUMI</small></h1>
            <p className="hero-line">北海道の旬を、<br />一皿ずつ、丁寧に。</p>
            <p className="hero-lead">
              すすきの駅から徒歩3分。北海道の魚介を中心に、<br />仕入れと素材に合わせた板前料理をお楽しみください。
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href={reserveUrl} target="_blank" rel="noreferrer">オンライン予約 <Arrow /></a>
              <a className="button button-line" href={`tel:${phone.replaceAll("-", "")}`}>電話 {phone}</a>
            </div>
            <div className="hero-facts" aria-label="店舗概要">
              <span>17:00—23:00</span>
              <span>日曜定休・事前予約は相談可</span>
              <span>すすきの駅5番出口 徒歩3分</span>
            </div>
          </div>
          <a className="scroll-cue" href="#story">SCROLL <span>↓</span></a>
        </section>

        <section className="section-paper" id="story">
          <SectionTitle index="01" en="THE CRAFT">素材を見て、火を入れ、味を整える。</SectionTitle>
          <div className="story-grid">
            <div className="lead-copy">
              <p>板前料理 渥美は、札幌・すすきので北海道の海の幸を中心に味わえる日本料理店です。店主は寿司店での修業を経て、日本料理店「板前料理深谷」で30年以上経験を重ね、2017年にこの地で独立しました。</p>
              <p>その日の食材を吟味し、持ち味に合わせて調理法、火加減、味付けを組み立てます。お造り、焼き物、揚げ物、寿司や雑炊まで、板前の手仕事がつながる一席です。</p>
            </div>
            <div className="name-panel" aria-label="店名の装飾">
              <span>渥</span><i>ATSUMI</i><small>JAPANESE CULINARY CRAFT</small>
            </div>
          </div>
          <div className="virtue-grid">
            <article><span>一</span><h3>旬の魚介</h3><p>北海道の海の幸を中心に、季節と仕入れに合わせて内容を整えます。</p></article>
            <article><span>二</span><h3>板前の火入れ</h3><p>鮮度だけに頼らず、焼き、酒焼き、揚げなど素材に合う仕事を選びます。</p></article>
            <article><span>三</span><h3>一品とおまかせ</h3><p>好みで選ぶ一品料理と、旬の流れを楽しむおまかせコースがあります。</p></article>
          </div>
        </section><figure className="refreshPhotoBand"><img src="/images/refresh-detail.jpg" alt="板前料理渥美の料理・店内写真" width="1179" height="877" loading="lazy" /><figcaption>板前料理渥美</figcaption></figure>

        <section className="section-ink" id="cuisine">
          <SectionTitle index="02" en="SEASONAL CUISINE" light>北海道の海から、今夜の一皿へ。</SectionTitle>
          <p className="section-intro">公式メニューで案内されている料理の一部です。季節や入荷状況により、内容・価格は変わる場合があります。</p>
          <div className="menu-grid">
            <article className="menu-feature"><span>01 / SIGNATURE</span><h3>鮪叩き</h3><strong>2,500円</strong><p>鮪の持ち味と香ばしさを引き出す、店を代表する一品として案内されています。</p></article>
            <article><span>02 / GRILLED</span><h3>北寄素焼き</h3><strong>1,300円</strong><p>北寄貝を素焼きにし、素材そのものの風味を味わう焼き物です。</p></article>
            <article><span>03 / SAKE GRILLED</span><h3>鰈酒焼き</h3><strong>1,500円</strong><p>酒焼きならではの香りと火入れで味わう、魚料理の一品。</p></article>
            <article><span>04 / SEASONAL</span><h3>のどぐろ酒焼き</h3><strong>6,000円〜</strong><p>季節の入荷に合わせて提供される酒焼き。最新の入荷は店舗へご確認ください。</p></article>
            <article><span>05 / SASHIMI</span><h3>お造り</h3><strong>水蛸・赤身・北寄ほか</strong><p>水蛸、鮪の赤身、北寄、活烏賊など、その日の海の幸を選べます。</p></article>
          </div>
          <div className="menu-note"><span>SAKE & DRINKS</span><p>料理に合わせる日本酒、焼酎、ワイン、ソフトドリンクも用意されています。</p><a href={menuUrl} target="_blank" rel="noreferrer">公式メニューを見る <Arrow /></a></div>
        </section>

        <section className="section-sand" id="course">
          <SectionTitle index="03" en="OMAKASE COURSE">仕入れから組み立てる、旬のおまかせ。</SectionTitle>
          <div className="course-lead"><p>その日の仕入れ状況に合わせて、お造りや焼き魚などを組み立てるおまかせコース。内容の希望は予約時に相談できます。</p><p>料理内容や価格は変更される場合があります。アレルギーや苦手な食材を含め、予約時に店舗へ直接ご確認ください。</p></div>
          <div className="course-grid">
            <article><span>SEASONAL OMAKASE</span><h3>旬のおまかせ</h3><strong>8,800円</strong><p>旬の食材を中心に、その日の仕入れで内容を整えるコースです。</p></article>
            <article><span>PREMIUM OMAKASE</span><h3>旬のおまかせ</h3><strong>11,000円</strong><p>8,800円のコースから刺身や焼き魚など食材のグレードを変えて構成します。</p></article>
          </div>
          <div className="center-actions"><a className="button button-dark" href={reserveUrl} target="_blank" rel="noreferrer">予約サイトへ <Arrow /></a><a className="text-link" href={`tel:${phone.replaceAll("-", "")}`}>コースを電話で相談 {phone}</a></div>
        </section>

        <section className="section-paper" id="information">
          <SectionTitle index="04" en="RESTAURANT INFORMATION">ご来店前に知っておきたいこと。</SectionTitle>
          <div className="info-grid">
            <dl className="info-list">
              <div><dt>正式店名</dt><dd>{formalName}</dd></div>
              <div><dt>店舗名</dt><dd>{storeName}</dd></div>
              <div><dt>所在地</dt><dd>〒064-0805<br />{address}</dd></div>
              <div><dt>電話番号</dt><dd><a href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a></dd></div>
              <div><dt>営業時間</dt><dd>17:00〜23:00<small>臨時休業は公式の新着情報でご確認ください</small></dd></div>
              <div><dt>定休日</dt><dd>日曜日<small>日曜日の事前予約は店舗へご相談ください</small></dd></div>
              <div><dt>席数</dt><dd>16席<small>カウンター6席・テーブル10席／個室なし</small></dd></div>
              <div><dt>支払い</dt><dd>クレジットカード可<small>電子マネー不可</small></dd></div>
              <div><dt>駐車場</dt><dd>専用駐車場なし<small>近隣のコインパーキングをご利用ください</small></dd></div>
            </dl>
            <aside className="reserve-panel">
              <p className="eyebrow">RESERVATION</p>
              <h3>席と料理を、<br />事前にご相談ください。</h3>
              <p>オンライン予約または電話をご利用ください。日曜、貸切、コース内容については電話での確認が確実です。</p>
              <a className="button" href={reserveUrl} target="_blank" rel="noreferrer">オンライン予約 <Arrow /></a>
              <a className="phone-link" href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a>
            </aside>
          </div>
        </section>

        <section className="section-ink" id="access">
          <SectionTitle index="05" en="ACCESS" light>すすきの駅から、徒歩3分。</SectionTitle>
          <div className="access-grid">
            <div className="access-copy">
              <p className="address">{address}</p>
              <p>札幌市営地下鉄南北線・すすきの駅5番出口から徒歩3分。南5条西4丁目、ニュー美松ビルの5階です。ビル名と階数までご確認のうえお越しください。</p>
              <div className="access-buttons"><a className="button button-gold" href={mapUrl} target="_blank" rel="noreferrer">Googleマップ <Arrow /></a><a className="text-link light-link" href={officialUrl} target="_blank" rel="noreferrer">公式サイトの店舗情報 <Arrow /></a></div>
            </div>
            <div className="map-card" aria-label="すすきの駅から店舗への案内図">
              <span className="map-station">SUSUKINO STATION · EXIT 5</span><span className="route" /><span className="map-pin">渥</span><strong>ニュー美松ビル 5F</strong><small>APPROX. 3 MINUTES ON FOOT</small>
            </div>
          </div>
        </section>

        <section className="section-sand" id="english">
          <SectionTitle index="06" en="ENGLISH GUIDE">English Guide</SectionTitle>
          <div className="english-grid">
            <div className="english-copy">
              <p><strong>Itamaeryori Atsumi</strong> is a Japanese kappo and omakase restaurant in Susukino, central Sapporo. The restaurant serves seasonal Japanese dishes centered on Hokkaido seafood, including sashimi, tuna tataki, grilled surf clam and sake-grilled fish.</p>
              <p>Seasonal omakase courses are listed at ¥8,800 and ¥11,000. Course content changes with the day&apos;s ingredients, and preferences can be discussed with the restaurant. Please confirm current availability and prices when booking.</p>
              <p>The restaurant is about a three-minute walk from Susukino Station Exit 5. Online and telephone reservations are available.</p>
            </div>
            <dl className="english-facts">
              <div><dt>Official name</dt><dd>{formalName}</dd></div>
              <div><dt>Romanized name</dt><dd>{romanizedName}</dd></div>
              <div><dt>Cuisine</dt><dd>Japanese cuisine, kappo, seafood and seasonal omakase</dd></div>
              <div><dt>Address</dt><dd>5F New Mimatsu Building, 1-18 Minami 5-jo Nishi 4-chome, Chuo-ku, Sapporo, Hokkaido 064-0805</dd></div>
              <div><dt>Hours</dt><dd>5:00 pm–11:00 pm</dd></div>
              <div><dt>Regular closing day</dt><dd>Sunday; advance Sunday reservations may be discussed</dd></div>
              <div><dt>Reservations</dt><dd>Online or by phone: +81-11-212-1603</dd></div>
              <div><dt>Access</dt><dd>About 3 minutes on foot from Susukino Station Exit 5</dd></div>
            </dl>
          </div>
          <a className="button button-dark english-button" href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <Arrow /></a>
        </section>

        <section className="section-paper" id="faq">
          <SectionTitle index="07" en="FREQUENTLY ASKED QUESTIONS">よくあるご質問。</SectionTitle>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.q}>
                <summary><span>Q{String(index + 1).padStart(2, "0")}</span>{faq.q}<i>＋</i></summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section-sand" id="links">
          <SectionTitle index="08" en="OFFICIAL & RESERVATION LINKS">公式情報と予約先。</SectionTitle>
          <div className="link-grid">
            <a href={officialUrl} target="_blank" rel="noreferrer"><span>OFFICIAL</span><strong>公式サイト</strong><Arrow /></a>
            <a href={reserveUrl} target="_blank" rel="noreferrer"><span>RESERVATION</span><strong>ホットペッパー予約</strong><Arrow /></a>
            <a href={menuUrl} target="_blank" rel="noreferrer"><span>MENU</span><strong>公式お品書き</strong><Arrow /></a>
            <a href={mapUrl} target="_blank" rel="noreferrer"><span>MAP</span><strong>Googleマップ</strong><Arrow /></a>
            <a href={tabelogUrl} target="_blank" rel="noreferrer"><span>RESTAURANT GUIDE</span><strong>食べログ</strong><Arrow /></a>
            <a href={supportUrl} target="_blank" rel="noreferrer"><span>PUBLIC PROFILE</span><strong>札幌中小企業支援センター</strong><Arrow /></a>
          </div>
          <div className="search-terms">
            <details>
              <summary>日本語の関連検索語 <span>{relatedJa.length} TERMS</span></summary>
              <div className="keyword-cloud">{relatedJa.map((term) => <span key={term}>{term}</span>)}</div>
            </details>
            <details>
              <summary>Related searches in English <span>{relatedEn.length} TERMS</span></summary>
              <div className="keyword-cloud">{relatedEn.map((term) => <span key={term}>{term}</span>)}</div>
            </details>
          </div>
        </section>

        <section className="closing">
          <div className="closing-mark" aria-hidden="true"><span>旬</span><i>渥</i></div>
          <div><p className="eyebrow">ITAMAERYORI ATSUMI · SUSUKINO</p><h2>今夜の旬を、<br />すすきので。</h2><p>一品料理も、おまかせも。席と料理のご希望は事前にご相談ください。</p><div className="closing-actions"><a className="button button-gold" href={reserveUrl} target="_blank" rel="noreferrer">オンライン予約 <Arrow /></a><a className="button button-line" href={`tel:${phone.replaceAll("-", "")}`}>電話する</a></div></div>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><strong>{storeName}</strong><span>すすきの 和食 Omakase restaurant</span></div>
        <address>{address}<br /><a href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a><br />17:00〜23:00／日曜定休</address>
        <div className="footer-links"><a href="#top">ページ上部へ ↑</a><a href={officialUrl} target="_blank" rel="noreferrer">公式サイト ↗</a><a href={mapUrl} target="_blank" rel="noreferrer">Googleマップ ↗</a></div>
        <p className="footer-note">営業時間・料理・価格などは変更される場合があります。ご来店前に店舗へ最新情報をご確認ください。</p>
      </footer>
    </>
  );
}
