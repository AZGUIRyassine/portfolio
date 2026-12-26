import React from "react";
import Head from "next/head";
import Image from "next/image";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import AnimatedText from "@/components/AnimatedText";
import TransitionEffect from "@/components/TransitionEffect";
import { siteConfig } from "@/data/portfolio";

const FramerImage = motion(Image);

const FeaturedNote = ({ img, title, tag, summary, github }) => {
  return (
    <li className="relative col-span-1 w-full p-4 bg-light border border-solid border-dark rounded-2xl dark:bg-dark dark:border-light">
      <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] bg-dark rounded-br-3xl dark:bg-light" />
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-block cursor-pointer overflow-hidden rounded-lg"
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
      <h2 className="capitalize text-2xl font-bold my-2 mt-4 xs:text-lg">
        {title}
      </h2>
      <p className="text-sm mb-3 text-dark/85 dark:text-light/85">{summary}</p>
      <div className="flex items-center justify-between gap-4">
        <span className="text-primary font-semibold dark:text-primaryDark text-sm">
          {tag}
        </span>
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold underline"
        >
          GitHub
        </a>
      </div>
    </li>
  );
};

const NoteRow = ({ title, date, tag }) => {
  return (
    <motion.li
      initial={{ y: 120 }}
      whileInView={{ y: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
      viewport={{ once: true }}
      className="relative w-full p-4 py-6 my-4 rounded-xl flex items-center justify-between gap-4 bg-light text-dark first:mt-0 border border-solid border-dark border-r-4 border-b-4 dark:border-light dark:bg-dark dark:text-light sm:flex-col sm:items-start"
    >
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="text-xs font-medium text-dark/65 dark:text-light/65">
          {tag}
        </span>
      </div>
      <span className="text-primary font-semibold dark:text-primaryDark whitespace-nowrap text-sm">
        {date}
      </span>
    </motion.li>
  );
};

const Articles = () => {
  return (
    <>
      <Head>
        <title>{`${siteConfig.brandName} | Security Notes & Lab Write-Ups`}</title>
        <meta
          name="description"
          content={`Technical notes and lab write-ups by ${siteConfig.brandName}`}
        />
      </Head>
      <TransitionEffect />
      <main className="w-full mb-16 flex flex-col items-center justify-center overflow-hidden dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text={siteConfig.articlesHeading}
            className="mb-16 lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl"
          />
          <ul className="grid grid-cols-2 gap-16 lg:gap-8 md:grid-cols-1 md:gap-y-16">
            {siteConfig.featuredNotes.map((note) => (
              <FeaturedNote key={note.title} {...note} />
            ))}
          </ul>
          <h2 className="font-bold text-4xl w-full text-center my-16 mt-28">
            Upcoming Lab Notes
          </h2>
          <ul>
            {siteConfig.notes.map((note) => (
              <NoteRow key={note.title} {...note} />
            ))}
          </ul>
        </Layout>
      </main>
    </>
  );
};

export default Articles;
