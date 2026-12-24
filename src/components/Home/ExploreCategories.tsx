import React, { Suspense } from "react";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
// import ExploreCategoryTab from "./ExploreCategoryTab";
import ExplorePhotographyCategory from "./ExplorePhotographyCategory";
import ExploreVideographyCategory from "./ExploreVideographyCategory";
import ReusableTabs from "../ui/ReusableTabs";
import { fetchWithAuth } from "@/lib/fetchWraper";
import TagTypes from "@/helpers/config/TagTypes";
import { ICategory } from "@/types";
import { FadeLoader } from "react-spinners";

const ExploreCategories = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await searchParams;
  const tab = params?.tab || "photoGraphy";
  const activeTab = (tab === "videoGraphy" ? "videoGraphy" : "photoGraphy") as
    | "photoGraphy"
    | "videoGraphy";

  const res = await fetchWithAuth(`/category/type/${activeTab}`, {
    next: {
      tags: [TagTypes.category],
      revalidate: 30
    },
  });
  const data = await res.json();
  const categories: ICategory[] = data?.data?.slice(0, 4);

  return (
    <section className="bg-[#fbf7f4] py-20 sm:py-24">
      <Container>
        <SectionHeader
          as="h2"
          title="Fotografické a videové služby pre každú príležitosť"
          description="Hľadáte svadobného fotografa, rodinné fotenie alebo reklamné video? Vyberte si službu a objavte tvorcov, ktorých štýl vám vyhovuje."
        />
        <div className="mt-12">
          <Suspense
            fallback={
              <div className="py-40 w-full flex justify-center items-center">
                <FadeLoader color="#ad2b08" />
              </div>
            }
          >
            <ReusableTabs<"photoGraphy" | "videoGraphy">
              align="center"
              activeTab={activeTab}
              tabs={[
                {
                  label: "Fotografia",
                  value: "photoGraphy",
                  content: (
                    <Suspense
                      fallback={
                        <div className="py-40 w-full flex justify-center items-center">
                          <FadeLoader color="#ad2b08" />
                        </div>
                      }
                    >
                      <ExplorePhotographyCategory categories={categories} />
                    </Suspense>
                  ),
                },

                {
                  label: "Video",
                  value: "videoGraphy",
                  content: (
                    <Suspense
                      fallback={
                        <div className="py-40 w-full flex justify-center items-center">
                          <FadeLoader color="#ad2b08" />
                        </div>
                      }
                    >
                      <ExploreVideographyCategory categories={categories} />
                    </Suspense>
                  ),
                },
              ]}
              tabContentStyle="mt-5"
            />
          </Suspense>
          {/* <ExploreCategoryTab /> */}
        </div>
      </Container>
    </section>
  );
};

export default ExploreCategories;