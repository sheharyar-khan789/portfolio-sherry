import Hero from "@/components/home/Hero";
import Proof from "@/components/home/Proof";
import Work from "@/components/home/Work";
import Trust from "@/components/home/Trust";
import Services from "@/components/home/Services";
import Practices from "@/components/home/Practices";
import Process from "@/components/home/Process";
import About from "@/components/home/About";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import JsonLd from "@/components/JsonLd";
import { education, faqs, profile, siteConfig } from "@/lib/data";

export default function Home() {
  const sameAs = [profile.github, profile.linkedin, ...profile.socials.map((s) => s.url)];
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      url: siteConfig.url,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Sarai Alamgir", addressCountry: "PK" },
      alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
      worksFor: { "@id": `${siteConfig.url}/#studio` },
      knowsAbout: ["Next.js", "TypeScript", "React", "Firebase", "Python", "Web application development", "Business automation"],
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#studio`,
      name: profile.brand,
      url: siteConfig.url,
      founder: { "@id": `${siteConfig.url}/#person` },
      description: siteConfig.description,
      areaServed: "Worldwide",
      address: { "@type": "PostalAddress", addressLocality: "Sarai Alamgir", addressCountry: "PK" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <Proof />
      <Work />
      <Services />
      <Trust />
      <Practices />
      <Process />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
