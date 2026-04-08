import React from "react";
import PartnersDistributors from "./PartnersDistributors";
import ViewPort from "@/global/components/wrapper/ViewPort";
import slugBasedPagesGQLData, {
  slugBasedGQLMetaData,
} from "@/graphql/pagesGQLAction";
import TopTitleDesc from "@/global/components/basic/TopTitleDesc";

export const revalidate = 0;

export async function generateMetadata() {
  try {
    return await slugBasedGQLMetaData("partners-and-distributors");
  } catch {
    return { title: "Partners & Distributors - MeraDhan", description: "MeraDhan partners and distributors" };
  }
}

const page = async () => {
  let data = null;
  try {
    data = await slugBasedPagesGQLData("partners-and-distributors");
  } catch {
    data = null;
  }

  if (data) {
    return (
      <ViewPort>
        <PartnersDistributors
          Description={data.Description}
          Content={data.Content}
          Slug={data.Slug}
          Title={data.Title}
          documentId={data.documentId}
        />
      </ViewPort>
    );
  }

  return (
    <ViewPort>
      <TopTitleDesc title="Partners &amp; Distributors" description="Partner with MeraDhan." />
      <div className="container py-12 text-center text-muted-foreground">
        <p>Content is currently unavailable. Please try again later.</p>
      </div>
    </ViewPort>
  );
};

export default page;
