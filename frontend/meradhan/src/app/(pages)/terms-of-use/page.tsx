import React from "react";
import TermsOfUse from "./TermsOfUse";
import ViewPort from "@/global/components/wrapper/ViewPort";
import slugBasedPagesGQLData, { slugBasedGQLMetaData } from "@/graphql/pagesGQLAction";
import TopTitleDesc from "@/global/components/basic/TopTitleDesc";

export const revalidate = 0;

export async function generateMetadata() {
  try {
    return await slugBasedGQLMetaData("terms-of-use");
  } catch {
    return { title: "Terms of Use - MeraDhan", description: "MeraDhan terms of use" };
  }
}

const page = async () => {
  let data = null;
  try {
    data = await slugBasedPagesGQLData("terms-of-use");
  } catch {
    data = null;
  }

  if (data) {
    return (
      <ViewPort>
        <TermsOfUse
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
      <TopTitleDesc title="Terms of Use" description="MeraDhan terms of use." />
      <div className="container py-12 text-center text-muted-foreground">
        <p>Content is currently unavailable. Please try again later.</p>
      </div>
    </ViewPort>
  );
};

export default page;
