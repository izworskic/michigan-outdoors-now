import assert from "node:assert/strict";
import test from "node:test";
import { plannerMetadata } from "../src/lib/planner-metadata";

test("trip pages name the maker once and preserve the selected destination", () => {
  const canonical = "/from/bay-city";
  const data = plannerMetadata({
    title: "Michigan Day Trips from Bay City",
    description: "Compare local plans.",
    alternates: { canonical },
    openGraph: { title: "Day trips from Bay City", url: canonical },
  });
  assert.deepEqual(data.title, { absolute: "Michigan Day Trips from Bay City | Michigan Outdoors Now | Chris Izworski" });
  assert.equal(data.description, "Compare local plans. By Chris Izworski.");
  assert.equal(data.openGraph?.title, "Day trips from Bay City | Chris Izworski");
  assert.equal(data.openGraph?.url, canonical);
  assert.equal(data.twitter?.title, data.openGraph?.title);
  assert.equal(data.twitter?.description, data.description);
  assert.equal(data.alternates?.canonical, canonical);
});

test("an absolute title with an existing byline stays intact", () => {
  const title = { absolute: "Hiking Near Bay City, MI | Chris Izworski" };
  const description = "By Chris Izworski. Plan a hike.";
  const data = plannerMetadata({ title, description, twitter: { title: "Bay City hikes" } });
  assert.deepEqual(data.title, title);
  assert.equal(data.description, description);
  assert.equal(data.twitter?.title, "Bay City hikes | Chris Izworski");
});
