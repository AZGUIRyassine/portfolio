import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";
import Layout from "@/components/Layout";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import TransitionEffect from "@/components/TransitionEffect";
import { siteConfig } from "@/data/portfolio";

const AnimatedNumbers = ({ value }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2500 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current && latest.toFixed(0) <= value) {
        ref.current.textContent = latest.toFixed(0);
      }
    });
  }, [springValue, value]);

  return <span ref={ref}>{value}</span>;
};

const About = () => {
  const [showEssay, setShowEssay] = useState(false);

  return (
    <>
      <Head>
        <title>{`${siteConfig.brandName} | About`}</title>
        <meta
          name="description"
          content={`${siteConfig.brandName} — ${siteConfig.role}`}
        />
      </Head>
      <TransitionEffect />
      <main className="flex w-full flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text={siteConfig.about.heading}
            className="mb-16 lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />
          <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
            <div className="col-span-3 flex flex-col items-start justify-start xl:col-span-4 md:order-2 md:col-span-8">
              <h2 className="mb-4 text-lg font-bold uppercase text-dark/75 dark:text-light/75">
                Biography
              </h2>
              <div className="space-y-4 font-medium">
                {siteConfig.about.biography.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="col-span-3 relative h-max rounded-2xl border-2 border-solid border-dark bg-light p-8 dark:bg-dark dark:border-light xl:col-span-4 md:order-1 md:col-span-8">
              <div className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-dark dark:bg-light" />
              <Image
                src={siteConfig.about.profileImage}
                alt={siteConfig.brandName}
                width={500}
                height={600}
                className="w-full h-auto rounded-2xl"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>

            <div className="col-span-2 flex flex-col items-end justify-between xl:col-span-8 xl:flex-row xl:items-center md:order-3">
              {siteConfig.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-end justify-center xl:items-center"
                >
                  <span className="inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl">
                    <AnimatedNumbers value={stat.value} />
                    {stat.suffix}
                  </span>
                  <h2 className="text-base font-medium capitalize text-right text-dark/75 dark:text-light/75 xl:text-center sm:text-sm">
                    {stat.label}
                  </h2>
                </div>
              ))}
            </div>
          </div>

          <section className="mb-16 w-full rounded-2xl border-2 border-solid border-dark bg-light p-8 dark:bg-dark dark:border-light md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h2 className="text-3xl font-bold text-primary dark:text-primaryDark sm:text-2xl">
                {siteConfig.about.essayTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowEssay((prev) => !prev)}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-dark text-light dark:bg-light dark:text-dark hover:opacity-90 transition"
              >
                {showEssay ? "Hide Full Essay" : "Read Full Essay"}
              </button>
            </div>
            {showEssay ? (
              <div className="space-y-4 text-base font-medium leading-relaxed">
                {siteConfig.about.essay.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm text-dark/75 dark:text-light/75">
                {siteConfig.about.essayTeaser}
              </p>
            )}
          </section>

          <Skills />
          <Experience />
          <Education />

          <section className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-1">
            <div className="rounded-2xl border-2 border-solid border-dark bg-light p-8 dark:bg-dark dark:border-light">
              <h2 className="text-3xl font-bold mb-6 text-primary dark:text-primaryDark">
                Certifications
              </h2>
              <ul className="space-y-4">
                {siteConfig.certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-center justify-between gap-4 border-b border-dark/15 dark:border-light/15 pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="font-semibold">{cert.name}</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-dark/5 dark:bg-light/10 border border-dark/20 dark:border-light/20 whitespace-nowrap">
                      {cert.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-solid border-dark bg-light p-8 dark:bg-dark dark:border-light">
              <h2 className="text-3xl font-bold mb-6 text-primary dark:text-primaryDark">
                Languages
              </h2>
              <ul className="space-y-4">
                {siteConfig.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between gap-4 border-b border-dark/15 dark:border-light/15 pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="font-semibold">{lang.name}</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary dark:bg-primaryDark/15 dark:text-primaryDark">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Layout>
      </main>
    </>
  );
};

export default About;
