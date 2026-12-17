import { ArrowUpRight } from "lucide-react";
import { principles, principlesTitle } from "@/lib/content";
import { Media } from "@/components/ui/media";
import { Section } from "@/components/ui/section";
import { Heading, Text } from "@/components/ui/typography";
import { ContactBand } from "@/components/marketing/contact-band";
import { PrinciplesRow } from "@/components/marketing/principles-row";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { SplitSection } from "@/components/marketing/split-section";

const team = [
  { name: "Chris Schmitt", role: "Strategy & Consulting", image: "/images/company/team/chris.jpg", linkedin: "https://www.linkedin.com/in/chris-schmitt-92086442/" },
  { name: "Phi Tran", role: "Engineering & AI", image: "/images/company/team/phitran.jpg", linkedin: "https://www.linkedin.com/in/phi-tran-m-s/" },
  { name: "Sam Tran", role: "Strategy & Consulting", image: "/images/company/team/sam.jpeg", linkedin: "https://www.linkedin.com/in/htsam22/", zoom: true },
];

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        title="Operational experience."
        accent="Engineering curiosity."
        description="We bring people who understand the work together with people who build automation. One team, focused on making your business work better."
      />

      <Section className="pt-0 sm:pt-0 lg:pt-0" aria-labelledby="team-title">
        <SectionHeader id="team-title" title="Our team" description="The people connecting business goals with what technology makes possible." />
        <div className="grid gap-11 md:grid-cols-3 md:gap-8 lg:gap-12">
          {team.map(member => (
            <article key={member.name} className="mx-auto w-full max-w-80">
              <Media
                src={member.image}
                alt={member.name}
                sizes="(min-width: 768px) and (max-width: 1152px) 30vw, 320px"
                className="aspect-square rounded-full"
                imgClassName={member.zoom ? "translate-y-[3%] scale-110" : "object-[center_30%]"}
              />
              <div className="mt-6 flex min-h-11 items-center justify-between gap-5">
                <Heading as="h3" size="lg">{member.name}</Heading>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="grid size-11 place-items-center rounded-sm border border-border-strong text-muted-foreground transition-colors duration-200 hover:border-foreground/40 hover:text-foreground"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
              <Text size="caption" className="mt-2 text-brand-violet">{member.role}</Text>
            </article>
          ))}
        </div>
      </Section>

      <SplitSection tone="inverse" title="Founded by efficiency enthusiasts.">
        <div className="space-y-6">
          <Text>We come from operations and engineering, with hands-on experience running and improving the kind of processes we now help clients transform. That is why we start with the work, not the technology: AI and automation earn their place by making day-to-day work simpler, faster, and more reliable.</Text>
          <Text>We believe the strongest solutions are quick to build, versatile enough to adapt, and scalable enough to grow. As technology keeps advancing and competition keeps intensifying, the key to staying ahead is creating solutions that can evolve with change while delivering value today.</Text>
        </div>
      </SplitSection>

      <Section aria-labelledby="principles-title">
        <SectionHeader id="principles-title" title={principlesTitle} />
        <PrinciplesRow items={principles} />
      </Section>

      <ContactBand />
    </>
  );
}
