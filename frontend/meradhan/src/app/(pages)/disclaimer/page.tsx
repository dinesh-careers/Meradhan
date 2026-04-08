import React from "react";
import Disclaimer from "./Disclaimer";
import ViewPort from "@/global/components/wrapper/ViewPort";
import slugBasedPagesGQLData, { slugBasedGQLMetaData } from "@/graphql/pagesGQLAction";
import TopTitleDesc from "@/global/components/basic/TopTitleDesc";

export const revalidate = 0;

export async function generateMetadata() {
  try {
    return await slugBasedGQLMetaData("disclaimer");
  } catch {
    return { title: "Disclaimer - MeraDhan", description: "MeraDhan disclaimer" };
  }
}

const page = async () => {
  let data = null;
  try {
    data = await slugBasedPagesGQLData("disclaimer");
  } catch (error) {
    console.error("Disclaimer CMS fetch error:", error);
    data = null;
  }

  if (data) {
    return (
      <ViewPort>
        <Disclaimer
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
      <TopTitleDesc title="Disclaimer" description="MeraDhan disclaimer information." />
      <div className="container py-12 text-center text-muted-foreground">
        <p>Content is currently unavailable. Please try again later.</p>
      </div>
    </ViewPort>
  );
};

export default page;
