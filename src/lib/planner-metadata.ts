import type { Metadata } from "next";
import { personSchema, siteUrl } from "./site";

const byline = personSchema.name;
const namedTitle = (value: string) => value.includes(byline) ? value : `${value} | ${byline}`;
const namedDescription = (value: string) => value.includes(byline) ? value : `${value} By ${byline}.`;

// Keep custom titles, URLs and preview fields on the individual trip planners.
// Use an absolute title so Next cannot append the layout name a second time.
export function plannerMetadata(page: Metadata & {
  title: string | { absolute: string };
  description: string;
}): Metadata {
  const title = typeof page.title === "string" ? page.title : page.title.absolute;
  const fullTitle = typeof page.title === "string" ? `${title} | Michigan Outdoors Now` : title;
  const og = page.openGraph;
  const twitter = page.twitter;
  // Local trip cards already print the byline and the starting town.
  const path = page.alternates?.canonical?.toString() || "";
  const local = /^\/from\/[^/]+\/[^/]+$/.test(path);
  const image = local ? path + "/opengraph-image" : "/opengraph-image";
  const socialTitle = namedTitle(typeof og?.title === "string" ? og.title : title);
  const socialDescription = namedDescription(og?.description || page.description);
  return {
    ...page,
    title: { absolute: namedTitle(fullTitle) },
    description: namedDescription(page.description),
    openGraph: {
      ...og,
      siteName: namedTitle(og?.siteName || "Michigan Outdoors Now"),
      title: socialTitle,
      description: socialDescription,
      url: og?.url ?? page.alternates?.canonical?.toString(),
    },
    twitter: {
      ...twitter,
      card: "summary_large_image",
      images: [{
        url: siteUrl + image,
        alt: local ? namedTitle(title) : "Michigan Outdoors Now, day trip planner by Chris Izworski",
      }],
      title: typeof twitter?.title === "string" ? namedTitle(twitter.title) : socialTitle,
      description: twitter?.description ? namedDescription(twitter.description) : socialDescription,
    },
  };
}
