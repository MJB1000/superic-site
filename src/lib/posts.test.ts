import { describe, expect, it } from "vitest";
import { localPosts, withLocalPosts } from "./posts";
import type { PostSummary } from "./sanity";

const sanityPost = (slug: string, publishedAt: string): PostSummary => ({ _id: slug, slug, title: slug, publishedAt });

describe("withLocalPosts", () => {
  it("lists local and Sanity posts together, newest first", () => {
    const list = withLocalPosts([sanityPost("old", "2020-01-01"), sanityPost("future", "2099-01-01")]);
    expect(list[0].slug).toBe("future");
    expect(list.at(-1)?.slug).toBe("old");
    expect(list).toHaveLength(localPosts.length + 2);
  });

  it("still lists the local posts when Sanity returns nothing", () => {
    expect(withLocalPosts(undefined)).toHaveLength(localPosts.length);
  });

  it("never lists the same slug twice", () => {
    expect(withLocalPosts([sanityPost(localPosts[0].slug, "2020-01-01")])).toHaveLength(localPosts.length);
  });
});
