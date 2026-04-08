import React from "react";
import PrivacyPolicy from "./PrivacyPolicy";
import ViewPort from "@/global/components/wrapper/ViewPort";
import slugBasedPagesGQLData, { slugBasedGQLMetaData } from "@/graphql/pagesGQLAction";
import TopTitleDesc from "@/global/components/basic/TopTitleDesc";

export const revalidate = 0;

export async function generateMetadata() {
  try {
    return await slugBasedGQLMetaData("privacy-policy");
  } catch {
    return { title: "Privacy Policy - MeraDhan", description: "MeraDhan privacy policy" };
  }
}

const page = async () => {
  let data = null;
  try {
    data = await slugBasedPagesGQLData("privacy-policy");
  } catch {
    data = null;
  }

  if (data) {
    return (
      <ViewPort>
        <PrivacyPolicy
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
      <TopTitleDesc title="Privacy Policy" description="MeraDhan privacy policy." />
      <div className="container py-12 text-center text-muted-foreground">
        <p>Content is currently unavailable. Please try again later.</p>
      </div>
    </ViewPort>
  );
};

export default page;
