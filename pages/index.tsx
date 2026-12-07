import { motion } from 'framer-motion';
import type { GetStaticProps } from 'next';
import Image from 'next/image';
import { FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import AnimatedElement from '../components/animated-element';
import Card from '../components/card';
import CityBanner from '../components/city-banner';
import CustomHead from '../components/head';
import TripsSection from '../components/trips-section';

type Props = { todayISO: string };

// Rebuilt hourly so the trips section stays current without a deploy.
export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { todayISO: new Date().toISOString().slice(0, 10) },
  revalidate: 3600,
});

export default function Home({ todayISO }: Props) {
  return (
    <>
      <CustomHead />
      <CityBanner />
      <main className="mx-auto flex max-w-7xl flex-col items-center px-4 pb-8 font-['JetBrains_Mono'] text-neutral-800 dark:text-neutral-200">
        <div className="w-full">
          <div className="relative z-10 -mt-[52px] mb-6 flex flex-row items-center justify-center">
            <Image
              src="https://pbs.twimg.com/profile_images/2095519240912805888/cTiK7Vpx_400x400.jpg"
              alt="Profile Photo"
              width={150}
              height={150}
              className="rounded-full shadow-lg ring-4 ring-neutral-50 dark:ring-neutral-950"
            />
          </div>
          <AnimatedElement
            as="h1"
            className="font-base mb-6 text-center font-['Schibsted_Grotesk'] text-3xl"
          >
            Thomas Chardonnens
          </AnimatedElement>

          <div className="mb-8 flex flex-row items-center justify-center space-x-6">
            <a href="https://twitter.com/thomas_chardo" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-lg border-2 bg-neutral-50 px-6 py-2 text-xl text-black dark:bg-black dark:text-white"
              >
                <FaXTwitter />
              </motion.button>
            </a>
            <a href="https://github.com/tchardonnens" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-lg border-2 bg-neutral-50 px-6 py-2 text-xl text-black dark:bg-black dark:text-white"
              >
                <FaGithub />
              </motion.button>
            </a>
            <a
              href="https://www.linkedin.com/in/thomaschardonnens/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-lg border-2 bg-white px-6 py-2 text-xl text-black dark:bg-black dark:text-white"
              >
                <FaLinkedinIn />
              </motion.button>
            </a>
          </div>

          <section className="mb-12 space-y-8 text-center text-base leading-relaxed">
            <AnimatedElement as="p" delay={0.3} className="text-sm">
              📍 Based in Paris, France
            </AnimatedElement>

            <div className="flex flex-col space-y-8">
              <AnimatedElement
                as="h3"
                delay={0.4}
                className="font-['Schibsted_Grotesk'] text-lg font-semibold"
              >
                Education
              </AnimatedElement>
              <AnimatedElement as="p" delay={0.5} className="text-sm">
                M.S. in Electronic Engineering and Computer Science
                <br />
                <a
                  href="https://www.isep.fr/"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  ISEP Paris
                </a>{' '}
                and{' '}
                <a
                  href="https://www.berkeley.edu/"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  University of California, Berkeley
                </a>
              </AnimatedElement>
            </div>

            <div className="flex flex-col space-y-8">
              <AnimatedElement
                as="h3"
                delay={0.7}
                className="font-['Schibsted_Grotesk'] text-lg font-semibold"
              >
                Software Engineer
              </AnimatedElement>
              <AnimatedElement
                as="div"
                delay={0.8}
                className="text-sm text-neutral-600 dark:text-neutral-400"
              >
                <a
                  href="https://mistral.ai/"
                  className="text-neutral-800 hover:text-blue-600 dark:text-neutral-200 dark:hover:text-blue-400"
                >
                  Mistral AI
                </a>{' '}
                – French AI lab
                <br />
                <a
                  href="https://rockfi.fr/"
                  className="text-neutral-800 hover:text-blue-600 dark:text-neutral-200 dark:hover:text-blue-400"
                >
                  RockFi
                </a>{' '}
                – Private wealth management startup
              </AnimatedElement>
            </div>

            <div className="flex flex-col space-y-8">
              <AnimatedElement
                as="h3"
                delay={0.9}
                className="font-['Schibsted_Grotesk'] text-lg font-semibold"
              >
                Software Engineer Internships
              </AnimatedElement>
              <AnimatedElement
                as="div"
                delay={1.0}
                className="text-sm text-neutral-600 dark:text-neutral-400"
              >
                <a
                  href="https://qonto.com/en"
                  className="text-neutral-800 hover:text-blue-600 dark:text-neutral-200 dark:hover:text-blue-400"
                >
                  Qonto
                </a>{' '}
                – European leader in neobanking for SMEs
                <br />
                <a
                  href="https://www.ledger.com/"
                  className="text-neutral-800 hover:text-blue-600 dark:text-neutral-200 dark:hover:text-blue-400"
                >
                  Ledger
                </a>{' '}
                – Leader in security for crypto-assets
                <br />
                <a
                  href="https://www.idemia.com/"
                  className="text-neutral-800 hover:text-blue-600 dark:text-neutral-200 dark:hover:text-blue-400"
                >
                  Idemia
                </a>{' '}
                – Leader in identity technologies
              </AnimatedElement>
            </div>

            <AnimatedElement as="p" delay={1.1} className="mx-auto max-w-2xl text-sm ">
              Mainly interested in searching for new ways
              <br />
              to compress knowledge and make it transferable.
            </AnimatedElement>
          </section>

          <section className="mb-12 space-y-6">
            <AnimatedElement
              as="h2"
              delay={1.2}
              className="mb-6 text-center font-['Schibsted_Grotesk'] text-2xl font-semibold"
            >
              Selected work
            </AnimatedElement>
            <AnimatedElement
              as="div"
              delay={1.3}
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              <Card
                title="Mistral AI MCP for Le Chat"
                description="Bring the widest enterprise-ready MCP connectors directory (+20 connectors) to Le Chat, with custom extensibility to bring your own connectors."
                linkProd="https://mistral.ai/news/le-chat-mcp-connectors-memories"
                backendStack="MCP"
                frontendStack="Le Chat"
              ></Card>

              <Card
                title="Qonto Customer Support Chatbot"
                description="RAG chatbot to help Qonto customers with their questions. Handles 50%+ of customer conversations autonomously and reduced time to solve user issues by 44% for 500k customers."
                linkProd="https://medium.com/qonto-way/meet-qontos-new-genai-chatbot-faster-smarter-and-ready-to-serve-with-mistral-s-power-e5fde2684e46"
                backendStack="RAG and Mistral AI model"
                frontendStack="Qonto website and apps"
              ></Card>

              <Card
                title="EEG Seizure Detection AI"
                description="CNN model that detects seizures from EEG brain wave data with 86% accuracy. Processes EEG signals into images for automated medical analysis, helping doctors identify seizure patterns."
                linkRepo="https://huggingface.co/ThomasCdnns/EEG-Seizure-Detection"
                backendStack="Python, PyTorch"
                frontendStack="HuggingFace"
              ></Card>

              <Card
                title="Tailored tours"
                description="Implementation of the TSP on a database of 2000 real locations in France to help tourists plan their trip according to their time constraints."
                linkProd="https://map.verycurious.xyz"
                linkRepo="https://github.com/tchardonnens/t3-back"
                backendStack="Go, Gin, SQLite"
                frontendStack="Next.js, Vercel"
              ></Card>

              <Card
                title="Plane buddy"
                description="Developed overnight to connect Berkeley BGA program students on flights to reach the campus. Achieved 200+ unique global visitors within 2 days, successfully facilitating meet-ups for several student groups."
                linkProd="https://plane-buddy.vercel.app/"
                linkRepo="https://github.com/tchardonnens/planeBuddy"
                backendStack="Node.js, Next.js, PostgreSQL"
                frontendStack="Next.js, Vercel"
              ></Card>
            </AnimatedElement>
          </section>

          <section className="mb-12">
            <AnimatedElement
              as="h2"
              delay={1.4}
              className="mb-6 text-center font-['Schibsted_Grotesk'] text-2xl font-semibold"
            >
              My trips
            </AnimatedElement>
            <AnimatedElement as="div" delay={1.5}>
              <TripsSection todayISO={todayISO} />
            </AnimatedElement>
          </section>
        </div>
      </main>
    </>
  );
}
