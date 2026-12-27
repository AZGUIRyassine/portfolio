import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/Layout";
import AnimatedText from "@/components/AnimatedText";
import { LinkArrow, GithubIcon } from "@/components/Icons";
import HireMe from "@/components/HireMe";
import TransitionEffect from "@/components/TransitionEffect";
import { siteConfig } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${siteConfig.brandName} | Communication Systems & Security Engineer`}</title>
        <meta name="description" content={siteConfig.home.subtitle} />
      </Head>
      <TransitionEffect />
      <main className="flex items-center text-dark w-full min-h-[calc(100vh-110px)] dark:text-light relative">
        <Layout className="pt-0 md:pt-16 sm:pt-8">
          <div className="flex items-center justify-between w-full lg:flex-col">
            <div className="w-1/2 md:w-full">
              <Image
                src={siteConfig.home.profileImage}
                alt={siteConfig.brandName}
                width={650}
                height={650}
                className="w-full h-auto lg:hidden md:inline-block md:w-full"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              />
            </div>
            <div className="w-1/2 flex flex-col items-start self-center lg:w-full lg:items-center lg:text-center">
              <span className="mb-3 inline-block px-3 py-1 rounded-full text-xs font-semibold border border-primary/40 text-primary dark:border-primaryDark/40 dark:text-primaryDark">
                {siteConfig.home.badge}
              </span>
              <AnimatedText
                text={siteConfig.home.title}
                className="!text-6xl !text-left xl:!text-5xl lg:!text-center lg:!text-6xl md:!text-5xl sm:!text-3xl"
              />
              <p className="my-4 text-base font-medium md:text-sm sm:text-xs">
                {siteConfig.home.subtitle}
              </p>
              <div className="flex items-center flex-wrap gap-4 self-start mt-2 lg:self-center lg:justify-center">
                {siteConfig.resumes.map((resume, index) => (
                  <a
                    key={resume.url}
                    href={resume.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={resume.fileName}
                    className={`flex items-center p-2.5 px-6 rounded-lg text-lg font-semibold border-2 border-solid transition md:p-2 md:px-4 md:text-base ${
                      index === 0
                        ? "bg-dark text-light border-transparent hover:bg-light hover:text-dark hover:border-dark dark:bg-light dark:text-dark dark:hover:bg-dark dark:hover:text-light dark:hover:border-light"
                        : "bg-transparent text-dark border-dark hover:bg-dark hover:text-light dark:text-light dark:border-light dark:hover:bg-light dark:hover:text-dark"
                    }`}
                  >
                    {resume.label} <LinkArrow className="w-6 ml-1" />
                  </a>
                ))}
                <Link
                  href="#contact"
                  className="text-lg font-medium capitalize text-dark underline dark:text-light md:text-base"
                >
                  Contact
                </Link>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-dark/80 dark:text-light/80 hover:text-primary dark:hover:text-primaryDark"
                >
                  <GithubIcon className="w-5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </Layout>

        <HireMe />

        <div className="absolute right-8 bottom-8 inline-block w-24 md:hidden">
          <Image
            src={siteConfig.home.lightBulbImage}
            alt="Light bulb illustration"
            width={100}
            height={140}
            className="w-full h-auto"
          />
        </div>
      </main>
    </>
  );
}
