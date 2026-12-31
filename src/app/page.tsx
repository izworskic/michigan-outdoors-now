import Image from "next/image";
import type { Metadata } from "next";
import { OutdoorIntentHub } from "../components/outdoor-intent-hub";
import { OpportunityPulse } from "../components/opportunity-pulse";
import { jsonLd, personSchema, siteUrl } from "../lib/site";

const plannerImage = `${siteUrl}/opengraph-image`;

export const metadata: Metadata = {
  // The document title names its maker after the written title. Social titles below stay as written.
  title: "What Should I Do Outside in Michigan Today? | Michigan Outdoors Now | Chris Izworski",
  description:
    "Tell us where you are starting and how far you will travel, or describe the kind of outdoor day you want in plain English. Discover Michigan places, live conditions, trails, water access, and practical trip ideas.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Michigan Outdoors Now — Find the right outdoor plan",
    description:
      "Starting point, maximum drive, where to go, when to go, why it works, and what could spoil the plan.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Michigan Outdoors Now — Find the right outdoor plan",
    description:
      "Starting point, maximum drive, where to go, when to go, why it works, and what could spoil the plan.",
  },
};

export default function Home() {

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${siteUrl}/#webpage`, url: siteUrl,
        mainEntity: { "@id": `${siteUrl}/#outdoor-planner` },
        primaryImageOfPage: { "@type": "ImageObject", url: plannerImage, width: 1200, height: 630 },
      },
      {
        "@type": "WebApplication",
        "@id": `${siteUrl}/#outdoor-planner`,
        name: "Michigan Outdoors Now",
        url: siteUrl,
        applicationCategory: "TravelApplication",
        operatingSystem: "Any",
        description: metadata.description,
        author: { "@id": personSchema["@id"] },
        featureList: [
          "Natural-language outdoor discovery from a Michigan starting point and inclusive maximum drive time",
          "Live mapped place discovery blended with curated Michigan destinations",
          "Best Michigan outdoor options for today and this weekend",
          "Best time window and practical watch-outs",
          "Specific-place condition checks",
          "Activity-specific live tools",
        ],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What does an eight-hour travel limit mean?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It means any qualifying destination from nearby through eight hours away can be considered. Eight hours is the maximum one-way drive, not a target distance.",
            },
          },
          {
            "@type": "Question",
            name: "How does Michigan Outdoors Now choose where to go?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It starts with your Michigan location and maximum travel time, filters to places inside that radius, then compares current conditions using activity-specific rules.",
            },
          },
          {
            "@type": "Question",
            name: "Does every activity use the same score?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Hiking, beaches, fishing, birding, paddling and dark-sky outings rely on different conditions and specialist data.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <OutdoorIntentHub />
      <OpportunityPulse />
      <figure style={{maxWidth:480, width:"92%", margin:"2rem auto", fontSize:"0.9rem", lineHeight:1.5}}>
        <Image unoptimized src={plannerImage} width={1200} height={630} loading="lazy" decoding="async"
          style={{display:"block", width:"100%", height:"auto", borderRadius:8, marginBottom:8}} alt="Michigan Outdoors Now, day trip planner by Chris Izworski" />
        <figcaption>Michigan Outdoors Now, a day trip planner by Chris Izworski.</figcaption>
      </figure>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    </>
  );
}
