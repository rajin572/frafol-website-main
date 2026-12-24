import React from "react";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import { fetchWithAuth } from "@/lib/fetchWraper";
import TagTypes from "@/helpers/config/TagTypes";
import { ITestimonial } from "@/types/testimonial.type";
import TestimonialSlider from "./TestimonialSlider";

const Testimonial = async () => {
  const res = await fetchWithAuth(`/feedback`, {
    next: {
      tags: [TagTypes.testimonial],
      revalidate: 60
    },
  });
  const data = await res.json();
  const testimonials: ITestimonial[] = data?.data?.result || [];

  if (!testimonials || testimonials?.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#fbf7f4] py-20 sm:py-24">
      <Container>
        <SectionHeader
          /* title="Their Experience, In Their Words" */
          as="h2"
          title="Skúsenosti s platformou Frafol"
          /* description="Hear from clients who found their perfect visual professional through our platform" */
          description="Prečítajte si hodnotenia klientov aj tvorcov a zistite, aké majú skúsenosti s platformou Frafol."
        />
        <div className="mt-12 relative">
          <TestimonialSlider data={testimonials} />
        </div>
      </Container>
    </section>
  );
};

export default Testimonial;