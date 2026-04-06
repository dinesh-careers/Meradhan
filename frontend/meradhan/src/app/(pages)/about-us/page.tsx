import React from "react";
import AboutUs from "./AboutUs";
import ViewPort from "@/global/components/wrapper/ViewPort";
import slugBasedPagesGQLData, {
  slugBasedGQLMetaData,
} from "@/graphql/pagesGQLAction";
import AboutMeraDhanSection from "./_components/sections/AboutMeraDhanSection";
import MissionVisionSection from "./_components/sections/MissionVisionSection";
import CoreValuesSection from "./_components/sections/CoreValuesSection";
import OfferingsSection from "./_components/sections/OfferingsSection";
import OurExports from "./_components/sections/OurExparts";
import WhyChooseUsSection from "./_components/sections/WhyChooseUsSection.tsx";
import TopTitleDesc from "@/global/components/basic/TopTitleDesc";

export const revalidate = 0;

const hasCmsToken = !!process.env.GRAPHQL_KEY && process.env.GRAPHQL_KEY !== "placeholder";

export async function generateMetadata() {
  if (!hasCmsToken) {
    return {
      title: "About Us - MeraDhan",
      description:
        "Learn about MeraDhan, India's premier fixed income education and investment platform.",
    };
  }
  try {
    return await slugBasedGQLMetaData("about-us");
  } catch {
    return {
      title: "About Us - MeraDhan",
      description:
        "Learn about MeraDhan, India's premier fixed income education and investment platform.",
    };
  }
}
const page = async () => {
  let data = null;
  if (hasCmsToken) {
    try {
      data = await slugBasedPagesGQLData("about-us");
    } catch {
      data = null;
    }
  }

  if (data) {
    return (
      <ViewPort>
        <AboutUs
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
      <TopTitleDesc title="About Us" description="Learn about MeraDhan, India's premier fixed income education and investment platform." />
      <AboutMeraDhanSection />
      <MissionVisionSection />
      <CoreValuesSection />
      <OfferingsSection />
      <OurExports />
      <WhyChooseUsSection />
    </ViewPort>
  );
};

export default page;
