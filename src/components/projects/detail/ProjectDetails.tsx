import Image from "next/image";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import Gallery from "./Gallery";
import { amenities, configurations, features, highlights, projects, type Project } from "./projects";
import styles from "./detail.module.css";

type ProjectProps = { project: Project };

function Hero({ project }: ProjectProps) {
  return (
    <header className="relative bg-dark pt-[69px] text-light sm:min-h-svh sm:pt-0">
      <Image
        src={project.image}
        {...project.imageSize}
        sizes="100vw"
        alt={project.fullName}
        priority
        className="w-full object-cover sm:absolute sm:inset-0 sm:h-full"
      />
      <div className="relative mx-auto flex max-w-7xl items-end justify-between gap-4 sm:px-6 sm:pt-32 sm:pb-8 md:px-10">
        <div className="w-full space-y-4 bg-dark p-6 shadow-lg sm:max-w-md sm:rounded-lg sm:border sm:border-light/30 sm:bg-brown-deep/70 sm:backdrop-blur-sm md:p-10">
          <div className="grid">
            <Image
              src="/images/stay_vista.png"
              width={220}
              height={96}
              className="mb-4 h-24 w-auto object-contain sm:hidden"
              alt="StayVista"
            />
            <p className="w-fit rounded-full bg-cream-deep px-3 py-1 text-sm font-semibold text-brown-deep">
              {project.address}
            </p>
            <h1 className="text-2xl font-semibold">{project.name}</h1>
            <p className="text-lg">2.5 &amp; 3.5 BHK with a storeroom, private pool and outhouse</p>
            <p className="mt-4 text-sm uppercase">Starting at</p>
            <p className="border border-brown-deep bg-brown-soft px-4 py-1 text-center text-sm font-semibold text-brown-deep sm:border-0">
              {configurations[0].price}
            </p>
          </div>
          <ul className="space-y-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span aria-hidden="true">✓</span>
                <span className="font-medium">{feature}</span>
              </li>
            ))}
          </ul>
          <a href="#contact" className="mt-6 block w-full border border-light py-3 text-center font-semibold transition-colors hover:bg-brown-deep">
            ENQUIRE NOW
          </a>
        </div>
        <Image
          src="/images/stay_vista.png"
          width={220}
          height={96}
          className="mb-28 hidden h-24 w-auto min-w-0 max-w-[22vw] object-contain sm:block"
          alt="StayVista"
        />
      </div>
    </header>
  );
}

function About({ project }: ProjectProps) {
  return (
    <section className="grid overflow-hidden lg:min-h-svh lg:grid-cols-2">
      <div className={`${styles.fromLeft} relative h-[60svh] lg:h-auto`}>
        <Image src={project.overview} alt={project.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className={`${styles.fromRight} flex flex-col justify-center px-8 py-12 lg:px-20`}>
        <p className={`${styles.eyebrow} ${styles.line}`}>About Us</p>
        <h2 className={`${styles.heading} mb-6`}>{project.name}</h2>
        <p className="mb-8 max-w-3xl font-medium leading-relaxed text-brown sm:text-lg">{project.about}</p>
        {project.brochure ? (
          <a href={project.brochure} download={`${project.name}.pdf`} className={styles.action}>
            Download Brochure
          </a>
        ) : (
          <a href="#contact" data-enquiry-purpose="Request a brochure" className={styles.action}>
            Request Brochure
          </a>
        )}
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section id="projectHighlights" className="bg-dark text-light">
      <div className={`${styles.content} grid gap-8 sm:grid-cols-[1fr_2fr] sm:gap-12`}>
        <div className="flex flex-col items-start justify-between">
          <h2 className="rounded-full bg-cream-deep px-3 py-1 text-sm font-semibold text-brown-deep">Project Highlight</h2>
          <p className="my-8 text-2xl font-medium tracking-wide md:my-12 lg:my-20 lg:text-3xl">
            Every detail tells a story. Here’s a glimpse into the craftsmanship, vision, and soul that set our second homes apart.
          </p>
          <a href="#amenities-section" className="flex items-center gap-2 font-semibold hover:underline">
            Explore Amenities <BsArrowRight aria-hidden="true" />
          </a>
        </div>
        <div className={styles.marquee} tabIndex={0} role="region" aria-label="Project highlights">
          {[0, 1].map((copy) => (
            <ul key={copy} className={styles.track} aria-hidden={copy === 1}>
              {highlights.map((highlight, index) => (
                <li key={highlight} className="m-2 w-[min(18rem,80vw)] rounded-md bg-light p-6 shadow-lg sm:w-auto">
                  <div className="relative grid h-56 place-items-center content-center gap-4 rounded-md border border-brown-soft px-5 shadow-md md:px-12">
                    <Image src="/logos/stars.svg" width={64} height={64} alt="" />
                    <p className="text-center text-lg text-brown-deep">{highlight}</p>
                    <span className="absolute top-2 right-3 text-sm font-semibold text-cream-deep sm:text-2xl" aria-hidden="true">
                      {index + 1}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-12 text-center">
      <p className={`${styles.eyebrow} ${styles.line}`}>Project {title}</p>
      <h2 className={styles.heading}>{title}</h2>
    </div>
  );
}

function PriceList({ project }: ProjectProps) {
  return (
    <section className="py-6">
      <div className={styles.content}>
        <SectionHeading title="Price List" />
        <div className="flex flex-wrap justify-center gap-8">
          {configurations.map(({ size, area, price }, index) => (
            <div key={size} className="relative w-full max-w-[360px] overflow-hidden rounded-lg bg-dark p-8 text-light shadow-lg transition-transform duration-300 motion-safe:hover:scale-[1.03]">
              <Image src={index ? project.image : project.overview} alt="" fill sizes="(max-width: 768px) 90vw, 360px" className="object-cover brightness-55" />
              <h3 className="relative mb-2 text-xl font-medium">{size}</h3>
              <p className="relative mb-2">{area} Sq. Yards*</p>
              <p className="relative mb-6 font-semibold">{price} Onwards</p>
              <div className="absolute right-4 bottom-4 text-4xl font-bold text-light/20" aria-hidden="true">0{index + 1}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Amenities() {
  return (
    <section id="amenities-section" className="scroll-mt-20 bg-dark py-6 text-light">
      <div className={styles.content}>
        <h2 className="w-fit rounded-full bg-cream-deep px-4 py-1 text-lg text-brown-deep">Amenities</h2>
        <div className="mt-4 grid gap-6 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map(([title, src]) => (
            <div key={title} className={styles.fromBelow}>
              <div className="group relative h-[360px] origin-top overflow-hidden rounded-lg bg-brown-deep/75 shadow-md transition-transform duration-300 motion-safe:hover:scale-105">
                <Image src={src} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover brightness-80 transition-transform duration-500 motion-safe:group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/80 via-transparent to-transparent" />
                <h3 className="absolute right-4 bottom-8 left-4 text-2xl leading-tight font-semibold transition-all duration-700 motion-safe:group-hover:bottom-24">
                  {title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section id="plans" className="scroll-mt-20 py-6">
      <div className={styles.content}>
        <SectionHeading title="Plans" />
        <div className="flex flex-wrap justify-center gap-12">
          {configurations.map(({ size }) => (
            <div key={size} className="w-full max-w-[340px] overflow-hidden rounded-lg shadow-xl transition-transform duration-300 motion-safe:hover:scale-[1.03]">
              <div className="relative h-64">
                <Image src="/images/plans_bg.webp" alt="" fill sizes="(max-width: 768px) 90vw, 340px" className="object-cover blur-sm" />
                <a
                  href="#contact"
                  aria-label={`Request ${size} floor plan`}
                  data-enquiry-purpose={`Request ${size} floor plan`}
                  className="absolute inset-0 m-auto h-max w-max rounded bg-dark px-4 py-2 text-light hover:bg-brown-deep"
                >
                  Request Plan
                </a>
              </div>
              <h3 className="bg-dark py-3 text-center text-xl font-medium text-light">{size}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location({ project }: ProjectProps) {
  return (
    <section className="bg-dark py-6 text-light">
      <div className={`${styles.content} grid items-center gap-8 md:grid-cols-2`}>
        <a
          className={styles.fromLeft}
          href={project.map}
          aria-label={`Open full-size ${project.name} map in a new tab`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={project.map}
            alt={`${project.name} location map`}
            width={707}
            height={1000}
            sizes="(max-width: 768px) 92vw, 44vw"
            className="mx-auto h-auto max-h-[38rem] w-auto rounded-lg object-contain"
          />
        </a>
        <div className={`${styles.fromRight} md:p-6`}>
          <h2 className="mb-4 text-2xl font-semibold">
            <span aria-hidden="true">● </span>Location Advantage
          </h2>
          <ul className="space-y-4">
            {project.landmarks.map((place) => (
              <li key={place} className="border-b border-cream-deep/50 pb-1">{place}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FAQ({ project }: ProjectProps) {
  const questions = [
    [`What is ${project.fullName}?`, project.about],
    ["Where is it located?", project.address],
    [
      "What are the available second-home sizes and configurations?",
      configurations.map(({ size, area }) => `${size} on ${area} sq. yards*`).join(" or ") + ".",
    ],
    ["What is the starting price?", `The ${configurations[0].size} homes start at ${configurations[0].price}.`],
    ["What amenities are included?", "There’s a private pool at each home, plus a clubhouse, a gym, an adventure park, a cycle track and shared lawns."],
    ["Who manages leasing and hospitality?", "StayVista is the leasing, rental and hospitality partner."],
    ["How can I arrange a site visit?", "Include your preferred visit date in the enquiry form below."],
  ];

  return (
    <section className="py-6">
      <div className={styles.content}>
        <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Frequently Asked Questions</h2>
        <div className="divide-y divide-cream-deep">
          {questions.map(([question, answer]) => (
            <details key={question} name="project-faq" className="group px-2 open:rounded-md open:shadow-2xl">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {question}
                <span aria-hidden="true" className="group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden group-open:block">−</span>
              </summary>
              <p className="py-4 text-brown">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function OtherProject({ project }: ProjectProps) {
  const other = projects[project.other];
  return (
    <section className="bg-dark py-6 text-light">
      <div className={styles.content}>
        <h2 className="mb-4 text-4xl font-semibold">Other Projects</h2>
        <div className={`${styles.fromBelow} group relative overflow-hidden rounded-xl shadow-lg`}>
          <Image
            src={other.image}
            alt={other.fullName}
            {...other.imageSize}
            sizes="(max-width: 1280px) 95vw, 1216px"
            className="h-auto min-h-[320px] w-full object-cover brightness-80 transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-brown-deep/80 via-brown-deep/20 to-transparent p-6">
            <h3 className="mb-1 text-2xl font-semibold">{other.name}</h3>
            <p className="mb-4 max-w-md">{other.description}</p>
            <Link
              href={`/projects/${project.other}`}
              aria-label={`Explore ${other.fullName} now`}
              className="self-start rounded-md border border-light px-4 py-1 text-sm font-medium transition hover:bg-light hover:text-dark"
            >
              Explore Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProjectDetails({ project }: ProjectProps) {
  return (
    <article className="tribe-project bg-light text-brown-deep">
      <Hero project={project} />
      <About project={project} />
      <Highlights />
      <PriceList project={project} />
      <Amenities />
      <Plans />
      <Location project={project} />
      <Gallery photos={project.gallery} name={project.name} />
      <FAQ project={project} />
      <OtherProject project={project} />
    </article>
  );
}
