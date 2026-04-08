import React from "react";
import CookiePolicy from "./CookiePolicy";
import ViewPort from "@/global/components/wrapper/ViewPort";
import slugBasedPagesGQLData, { slugBasedGQLMetaData } from "@/graphql/pagesGQLAction";
import TopTitleDesc from "@/global/components/basic/TopTitleDesc";

export const revalidate = 0;

export async function generateMetadata() {
  try {
    return await slugBasedGQLMetaData("cookie-policy");
  } catch {
    return { title: "Cookie Policy - MeraDhan", description: "MeraDhan cookie policy" };
  }
}

const page = async () => {
  let data = null;
  try {
    data = await slugBasedPagesGQLData("cookie-policy");
  } catch {
    data = null;
  }

  if (data) {
    return (
      <ViewPort>
        <CookiePolicy
          Content={data.Content}
          Description={data.Description}
          Slug={data.Slug}
          Title={data.Title}
          documentId={data.documentId}
        />
      </ViewPort>
    );
  }

  return (
    <ViewPort>
      <TopTitleDesc title="Cookie Policy" description="MeraDhan cookie policy." />
      <div className="container py-12 text-center text-muted-foreground">
        <p>Content is currently unavailable. Please try again later.</p>
      </div>
    </ViewPort>
  );
};

export default page;
