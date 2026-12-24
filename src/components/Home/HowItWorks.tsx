import React from "react";
import { CalendarCheck, Camera, Download, Search } from "lucide-react";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

// Heading, intro and steps are also sent to search engines as HowTo JSON-LD (home page).
export const howItWorksHeading = {
  /* title: "How It Works" */
  title: "Ako si objednať fotenie alebo natáčanie",
  /* description: "Frafol makes it easy to find and hire the perfect photographer or videographer for your project." */
  description: "Od výberu tvorcu až po prevzatie hotových fotografií alebo videa – v štyroch krokoch.",
};

export const howItWorksSteps = [
  {
    /* name: "Search" */
    name: "Vyhľadajte tvorcu",
    /* description: "Browse through our collection of photographers and videographers or use our search to find the perfect match." */
    description: "Vyberte si službu a prezrite si portfóliá fotografov a kameramanov.",
    icon: Search,
  },
  {
    /* name: "Book" */
    name: "Dohodnite si termín",
    /* description: "Schedule a meeting, discuss your project details and confirm your booking with your chosen professional." */
    description: "Vyberte si tvorcu a dohodnite si cenu, miesto a podrobnosti fotenia alebo natáčania.",
    icon: CalendarCheck,
  },
  {
    /* name: "Shoot" */
    name: "Fotenie alebo natáčanie",
    /* description: "Meet with your professional and let them capture amazing images or videos for your project." */
    description: "Tvorca realizuje fotenie či natáčanie podľa dohodnutých podmienok.",
    icon: Camera,
  },
  {
    /* name: "Receive" */
    name: "Prevezmite fotografie alebo video",
    /* description: "Get your edited photos or videos and provide feedback on your experience with the professional." */
    description: "Prevezmite hotové fotografie či video a podeľte sa o svoju skúsenosť.",
    icon: Download,
  },
];

// Dark band with 4 numbered steps: step number + icon, title, text.
const HowItWorks = () => {
  return (
    <section id="ako-to-funguje" className="scroll-mt-24 bg-[#1f1d1c] py-20 sm:py-24">
      <Container>
        <SectionHeader
          tone="dark"
          as="h2"
          title={howItWorksHeading.title}
          description={howItWorksHeading.description}
        />

        {/* Steps sit directly on the dark background: no cards, borders or backgrounds of their own. */}
        <ol className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map(({ name, description, icon: Icon }, i) => (
            <li key={name}>
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold tabular-nums text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon className="size-7 text-third-color" strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 text-lg sm:text-xl font-bold text-white">{name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/60">{description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default HowItWorks;
