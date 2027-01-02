import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { jsonLd, siteUrl } from "../../lib/site";
import styles from "./field.module.css";

const title = "Planning a Michigan day trip with Chris Izworski";
const description = "Chris Izworski created Michigan Outdoors Now. Try his four-hour example to see how a longer drive changes the time left for a walk.";
const url = `${siteUrl}/chris-izworski`;
const photo = "https://chrisizworski.com/assets/outdoor-journal/chris-izworski-forest-trail.webp";
const alt = "Chris Izworski beside a massive tree trunk on a woodland path";
const credit = "https://chrisizworski.com/chris-izworski/";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  authors: [{ name: "Chris Izworski", url: credit }],
  alternates: { canonical: url },
  openGraph: {
    type: "profile", title, description, siteName: "Michigan Outdoors Now", url,
    images: [{ url: photo, width: 1205, height: 1600, alt }],
  },
  twitter: {
    card: "summary_large_image", title, description,
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630,
      alt: "Michigan Outdoors Now, a day trip planner by Chris Izworski" }],
  },
};

const profile = {
  "@context": "https://schema.org", "@type": "ProfilePage", "@id": url + "#profile",
  url, name: title, description, isPartOf: { "@id": siteUrl + "/#website" },
  mainEntity: { "@id": "https://chrisizworski.com/#person" },
  primaryImageOfPage: { "@type": "ImageObject", url: photo, contentUrl: photo, caption: alt,
    width: 1205, height: 1600, creditText: "Chris Izworski collection" },
};

export default function FieldNote() {
  return (
    <article className={styles.note}>
      <header>
        <div>
          <b>Michigan Outdoors Now · Bay City</b>
          <h1>Chris Izworski</h1>
          <p>Chris is a Michigan hiker, paddler and gardener who lives along Saginaw Bay. He built Michigan Outdoors Now to help people pick a trip when they have a whole map of possibilities and only an afternoon before dinner.</p>
          <Link className={styles.start} href="/from/bay-city">Try a day from Bay City →</Link>
        </div>
        <figure>
          <Image src={photo} unoptimized width={1205} height={1600} alt={alt} />
          <figcaption>From <a href="https://chrisizworski.com/outdoor-photo-journal/#forest-trail">Chris Izworski’s outdoor journal</a>. Leave time to stop along the trail.</figcaption>
        </figure>
      </header>
      <section>
        <h2>How much of four hours is yours?</h2>
        <p>Suppose you leave at 1 p.m. and want to be home by 5. Set aside 30 minutes for parking, getting ready and a little room on the return trip. Compare two sample drives.</p>
        <dl>
          <div><dt>30 minutes each way</dt><dd>2 hr 30 min outside</dd></div>
          <div><dt>75 minutes each way</dt><dd>1 hr outside</dd></div>
        </dl>
        <p>The extra 45 minutes on the map costs 90 minutes on the trail. For a two-hour walk, the one-way drive can be at most 45 minutes. If the return route takes longer, subtract that extra time too.</p>
        <p>Start with <Link href="/places/bay-city-state-park">Bay City State Park</Link> or compare <Link href="/hiking/easy-short-hikes-michigan">short Michigan walks</Link>. Check the actual route and access before you go. Both drive times are examples.</p>
        <p><Link href="/">Open the day planner</Link> · <a href={credit} rel="author">More about Chris Izworski</a></p>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(profile) }} />
    </article>
  );
}
