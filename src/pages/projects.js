import React from "react";
import Head from "next/head";
import Image from "next/image";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import AnimatedText from "@/components/AnimatedText";
import { GithubIcon } from "@/components/Icons";
import TransitionEffect from "@/components/TransitionEffect";
import { siteConfig } from "@/data/portfolio";

const FramerImage = motion(Image);

const primaryBtn =
  "rounded-lg bg-dark text-light p-2 px-6 text-base font-semibold dark:bg-light dark:text-dark hover:opacity-90 transition sm:px-4 sm:text-sm";
const outlineBtn =
  "rounded-lg border-2 border-solid border-dark text-dark p-2 px-6 text-base font-semibold hover:bg-dark hover:text-light transition dark:border-light dark:text-light dark:hover:bg-light dark:hover:text-dark sm:px-4 sm:text-sm";

const FeaturedProject = ({
  type,
  title,
  summary,
  tags,
  img,
  github,
  link,
  linkLabel,
  report,
  reportLabel,
}) => {
  const liveHref = link || github;
  return (
    <article className="w-full flex items-center justify-between relative rounded-br-2xl rounded-3xl border border-solid border-dark bg-light shadow-2xl p-12 dark:bg-dark dark:border-light lg:flex-col lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4">
      <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2.5rem] bg-dark dark:bg-light rounded-br-3xl xs:-right-2 sm:h-[102%] xs:w-full xs:rounded-[1.5rem]" />
      <a
        href={liveHref}
        target="_blank"
        rel="noopener noreferrer"
        className="w-1/2 cursor-pointer overflow-hidden rounded-lg lg:w-full"
      >
        <FramerImage
          src={img}
          alt={title}
          width={800}
          height={500}
          className="w-full h-auto"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2 }}
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
        />
      </a>

      <div className="w-1/2 flex flex-col items-start justify-between pl-6 lg:w-full lg:pl-0 lg:pt-6">
        <span className="text-primary font-medium text-xl dark:text-primaryDark xs:text-base">
          {type}
        </span>
        <h2 className="my-2 w-full text-left text-3xl font-bold dark:text-light sm:text-xl">
          {title}
        </h2>
        <p className="my-2 font-medium text-dark dark:text-light sm:text-sm">
          {summary}
        </p>
        {tags && tags.length > 0 ? (
          <div className="flex flex-wrap gap-2 my-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold px-2.5 py-1 rounded-full border border-dark/25 dark:border-light/25 bg-dark/5 dark:bg-light/10"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        <div className="mt-2 flex items-center flex-wrap gap-4">
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10"
              aria-label={`GitHub for ${title}`}
            >
              <GithubIcon />
            </a>
          ) : null}
          {report ? (
            <a
              href={report}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryBtn}
            >
              {reportLabel || "Read Report (PDF)"}
            </a>
          ) : null}
          <a
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
            className={report ? outlineBtn : primaryBtn}
          >
            {linkLabel || (link ? "Visit Project" : "View on GitHub")}
          </a>
        </div>
      </div>
    </article>
  );
};

const Project = ({
  title,
  type,
  summary,
  tags,
  img,
  github,
  link,
  linkLabel,
  report,
  reportLabel,
}) => {
  const liveHref = link || github;
  return (
    <article className="w-full flex flex-col items-center justify-center rounded-2xl border border-solid border-dark bg-light p-6 relative dark:bg-dark dark:border-light xs:p-4">
      <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] bg-dark rounded-br-3xl dark:bg-light md:-right-2 md:w-[101%] xs:h-[102%] xs:rounded-[1.5rem]" />
      <a
        href={liveHref}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full cursor-pointer overflow-hidden rounded-lg"
      >
        <FramerImage
          src={img}
          alt={title}
          width={800}
          height={500}
          className="w-full h-auto"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2 }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
        />
      </a>

      <div className="w-full flex flex-col items-start justify-between mt-4">
        <span className="text-primary font-medium text-lg dark:text-primaryDark md:text-base">
          {type}
        </span>
        <h2 className="my-2 w-full text-left text-2xl font-bold lg:text-xl">
          {title}
        </h2>
        {summary ? (
          <p className="text-sm font-medium text-dark/85 dark:text-light/85 mb-3">
            {summary}
          </p>
        ) : null}
        {tags && tags.length > 0 ? (
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold px-2.5 py-1 rounded-full border border-dark/25 dark:border-light/25 bg-dark/5 dark:bg-light/10"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="w-full mt-2 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center flex-wrap gap-4">
            <a
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-semibold underline md:text-sm"
            >
              {linkLabel || (link ? "Visit Project" : "GitHub Profile")}
            </a>
            {report ? (
              <a
                href={report}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-semibold underline md:text-sm"
              >
                {reportLabel || "Read Report (PDF)"}
              </a>
            ) : null}
          </div>
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 md:w-6"
              aria-label={`GitHub for ${title}`}
            >
              <GithubIcon />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  return (
    <>
      <Head>
        <title>{`${siteConfig.brandName} | Projects`}</title>
        <meta
          name="description"
          content={`FTTH, cybersecurity, networking, and ML projects by ${siteConfig.brandName}`}
        />
      </Head>
      <TransitionEffect />
      <main className="w-full mb-16 flex flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text={siteConfig.projectsHeading}
            className="mb-16 lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl"
          />

          <div className="grid grid-cols-12 gap-24 gap-y-24 xl:gap-x-16 lg:gap-x-8 md:gap-y-20 sm:gap-x-0">
            {siteConfig.projects.map((project) => (
              <div
                key={project.title}
                className={
                  project.featured ? "col-span-12" : "col-span-6 lg:col-span-12"
                }
              >
                {project.featured ? (
                  <FeaturedProject {...project} />
                ) : (
                  <Project {...project} />
                )}
              </div>
            ))}
          </div>
        </Layout>
      </main>
    </>
  );
};

export default Projects;
