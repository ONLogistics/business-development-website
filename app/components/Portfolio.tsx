"use client";

import Image from "next/image";
import {
  ArrowRight,
  ExternalLink,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

type SuccessStory = {
  image: string;
  category: string;
  title: string;
  description: string;
  result: string;
  link: string;
};

type PortfolioProject = {
  image: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  link: string;
};

const successStories: SuccessStory[] = [
  {
    image: "/images/portfolio/success-1.png",
    category: "",
    title: "Karishma Vijay - Kishkin",
    description:
"We partnered with Karishma Vijay, founder of Kishkin, to provide strategic creative and digital solutions that helped strengthen the brand's identity and online presence. This collaboration reflects our commitment to supporting visionary founders by building premium brand experiences that drive growth, customer engagement, and long-term success.",
    result: "540% Brand Growth",
    link: "https://kishkin.com/collections/oils-and-serums",
  },
  {
    image: "/images/portfolio/success-2.png",
    category: "",
    title: "Julian O'hayon - BLVK Paris",
    description:
"We partnered with Julian O'hayon, founder of BLVK Paris, to support the brand through strategic creative and digital services. This collaboration reflects our commitment to helping visionary founders strengthen their brand presence, elevate customer experience, and build businesses positioned for long-term growth.",
    result: "3.5x Conversion Rate",
    link: "https://blvck.com/",
  },
  {
    image: "/images/portfolio/success-3.png",
    category: "",
    title: "HUDA - Huda Beauty",
    description:
"We partnered with Huda Kattan, founder of Huda Beauty, to deliver strategic creative and digital solutions that supported the brand's premium presence. This collaboration highlights our ability to work alongside globally recognized founders, creating impactful experiences that strengthen brand identity, engage customers, and support continued business growth.",
    result: "180% Sales Increase",
    link: "https://hudabeauty.com/en-us",
  },
];

const portfolioProjects: PortfolioProject[] = [
  {
    image: "/images/portfolio/project-1.png",
    category: "",
    title: "BLVCK",
    description:
"From fashion and accessories to everyday essentials, every Blvck piece is designed with a bold visual identity: sleek, premium, and instantly recognizable. Our collections combine modern streetwear, refined details, and a fully black aesthetic made for those who want to stand out without saying too much.Blvck Paris is not just about what you wear - it’s about a mindset. A world where everything is darker, cleaner, sharper, and more intentional.Welcome to the Blvck lifestyle.",    
    
      technologies: ["UIUX"],
    link: "https://blvck.com/",
  },
  {
    image: "/images/portfolio/project-2.png",
    category: "",
    title: "Kishkin",
    description:
"At Kishkin, we believe that skincare isn't just a routine; it's a journey of self-care and self-discovery. Our curated selection of premium skincare products are designed to elevate your skincare regimen,offering you a sanctuary of indulgence and transformation. Kishkin is more than skincare,it's a brand on real experiences,real skin, and real results.Empower Your Skincare", 
     technologies: [""],
    link: "https://kishkin.com/collections/oils-and-serums",
  },
  {
    image: "/images/portfolio/project-3.png",
    category: "",
    title: "Huda Beauty",
    description:
      "We partnered with Huda Kattan, founder of Huda Beauty, to deliver strategic creative and digital solutions that supported the brand's premium presence. This collaboration highlights our ability to work alongside globally recognized founders, creating impactful experiences that strengthen brand identity, engage customers, and support continued business growth.",
    technologies: [""],
    link: "https://hudabeauty.com/en-us",
  },
  {
    image: "/images/portfolio/project-4.png",
    category: "",
    title: "Ghosted",
    description:
      "From fashion and accessories to everyday essentials, every Blvck piece is designed with a bold visual identity: sleek, premium, and instantly recognizable. Our collections combine modern streetwear, refined details, and a fully black aesthetic made for those who want to stand out without saying too much.Blvck Paris is not just about what you wear - it’s about a mindset. A world where everything is darker, cleaner, sharper, and more intentional.",
    technologies: [""],
    link: "https://www.byghosted.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio",
  },
];

const successContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const projectContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Portfolio() {
  return (
    <main className="overflow-hidden bg-[#101010] text-white">
      {/* Hero Section */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden border-b border-white/10 px-6 pb-20 pt-32 sm:min-h-[600px] lg:min-h-[680px] lg:px-10">
        {/* Background Glow */}
        <div className="absolute left-1/2 top-1/2 h-[480px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/[0.035] blur-[120px]" />

        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.035]">
          <div className="absolute left-0 top-1/3 h-px w-full bg-white" />
          <div className="absolute left-0 top-2/3 h-px w-full bg-white" />
          <div className="absolute left-1/4 top-0 h-full w-px bg-white" />
          <div className="absolute right-1/4 top-0 h-full w-px bg-white" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="relative mx-auto max-w-5xl text-center"
          >
            

            <h1 className="mt-6 text-5xl font-black uppercase tracking-[0.08em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
              Portfolio
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
              From emerging startups to established businesses, we've partnered with entrepreneurs to build brands, develop products, launch digital platforms, and create scalable business infrastructure that drives long-term growth.  Explore a selection of our featured projects across multiple industries.
            </p>
          </motion.div>

          {/* Animated Hook Line */}
          <div className="relative mx-auto mt-14 h-[130px] w-full max-w-5xl sm:h-[160px]">
            <svg
              viewBox="0 0 1000 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <filter
                  id="portfolio-line-glow"
                  x="-30%"
                  y="-200%"
                  width="160%"
                  height="500%"
                >
                  <feGaussianBlur stdDeviation="7" result="blur" />

                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <linearGradient
                  id="portfolio-line-gradient"
                  x1="20"
                  y1="120"
                  x2="980"
                  y2="80"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FACC15" stopOpacity="0" />
                  <stop
                    offset="0.2"
                    stopColor="#FACC15"
                    stopOpacity="0.35"
                  />
                  <stop offset="0.5" stopColor="#FDE047" />
                  <stop
                    offset="0.8"
                    stopColor="#FACC15"
                    stopOpacity="0.35"
                  />
                  <stop offset="1" stopColor="#FACC15" stopOpacity="0" />
                </linearGradient>

                <path
                  id="portfolio-arrow-path"
                  d="M20 130C180 130 246 35 410 72C545 102 575 162 730 111C820 81 890 46 980 55"
                />
              </defs>

              {/* Glow Line */}
              <use
                href="#portfolio-arrow-path"
                stroke="#FACC15"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.18"
                filter="url(#portfolio-line-glow)"
              />

              {/* Main Line */}
              <use
                href="#portfolio-arrow-path"
                stroke="url(#portfolio-line-gradient)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <circle
                cx="20"
                cy="130"
                r="3"
                fill="#FACC15"
                opacity="0.35"
              />

              <circle
                cx="980"
                cy="55"
                r="3"
                fill="#FACC15"
                opacity="0.35"
              />

              {/* Moving Arrow */}
              <g filter="url(#portfolio-line-glow)">
                <path
                  d="M-11 -7L2 0L-11 7L-7 0L-11 -7Z"
                  fill="#FACC15"
                >
                  <animateMotion
                    dur="5s"
                    repeatCount="indefinite"
                    rotate="auto"
                    path="M20 130C180 130 246 35 410 72C545 102 575 162 730 111C820 81 890 46 980 55"
                  />
                </path>

                <circle r="3.5" fill="#FDE047">
                  <animateMotion
                    dur="5s"
                    repeatCount="indefinite"
                    rotate="auto"
                    path="M20 130C180 130 246 35 410 72C545 102 575 162 730 111C820 81 890 46 980 55"
                  />
                </circle>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Creative Success Stories */}
      <section className="border-b border-white/10 px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.65,
            }}
            className="mb-12 max-w-3xl sm:mb-16"
          >
            

            <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Creative Success Stories
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
              Meet the founders who trusted ON CORPORATIONS to develop their brands, build their infrastructure, and launch businesses designed for long-term growth.
            </p>
               
 <motion.div
    initial={{
      opacity: 0,
      x: -20,
    }}
    whileInView={{
      opacity: 1,
      x: 0,
    }}
    viewport={{
      once: true,
      amount: 0.3,
    }}
    transition={{
      duration: 0.6,
      delay: 0.15,
    }}
    className="mt-8 flex min-h-12 items-center border-l-2  pl-5"
  >
    <span className="rounded-md border border-white/[0.06] bg-white/[0.04] px-3 py-2 text-[11px] font-medium text-white/65 shadow-lg backdrop-blur-sm sm:text-xs">
      Real founders. Real businesses. Real growth.
    </span>
  </motion.div>
          </motion.div>

          {/* Success Stories Grid */}
          <motion.div
            variants={successContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.08,
            }}
            className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {successStories.map((story, index) => (
              <SuccessStoryCard
                key={`${story.title}-${index}`}
                story={story}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Projects */}
      <section className="border-b border-white/10 bg-[#121212] px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.65,
            }}
            className="mb-12 max-w-3xl sm:mb-16"
          >
            

            <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
             Portfolio Projects
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
              Explore how ON CORPORATIONS transforms ambitious ideas into scalable businesses through strategic branding, product development, digital infrastructure, and enterprise solutions.
            </p>
            

  {/* Success Stories Hook Line */}
  <motion.div
    initial={{
      opacity: 0,
      x: -20,
    }}
    whileInView={{
      opacity: 1,
      x: 0,
    }}
    viewport={{
      once: true,
      amount: 0.3,
    }}
    transition={{
      duration: 0.6,
      delay: 0.15,
    }}
    className="mt-8 flex min-h-12 items-center border-l- pl2-5"
  >
    <span className="rounded-md border border-white/[0.06] bg-white/[0.04] px-3 py-2 text-[11px] font-medium text-white/65 shadow-lg backdrop-blur-sm sm:text-xs">
     Explore a selection of our featured projects across multiple industries. of our notable works:
    </span>
  </motion.div>
          </motion.div>

          {/* Portfolio Projects Grid */}
          <motion.div
            variants={projectContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.06,
            }}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
          >
            {portfolioProjects.map((project, index) => (
              <PortfolioProjectCard
                key={`${project.title}-${index}`}
                project={project}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden px-6 py-24 lg:px-10 lg:py-28">
        <Image
          src="/images/contact1.png"
          alt="Start your business with ON Corporation"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />

        <div className="absolute inset-0 bg-black/75" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-transparent to-black/90" />

        <div className="absolute left-1/2 top-1/2 h-48 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/[0.04] blur-[80px]" />

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
          }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-yellow-400 sm:text-sm">
            Build With Us
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            Ready to Build Your Next Success Story?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            Partner with ON CORPORATIONS to transform your vision into a
            premium, scalable, and high-performance business.
          </p>

          <a
            href="/contact#contact-form"
            className="group mt-8 inline-flex items-center justify-center gap-3 rounded-md bg-yellow-400 px-7 py-3.5 text-sm font-semibold text-black transition duration-300 hover:bg-yellow-300"
          >
            Start Your Business

            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </section>
    </main>
  );
}

type SuccessStoryCardProps = {
  story: SuccessStory;
  index: number;
};

function SuccessStoryCard({
  story,
  index,
}: SuccessStoryCardProps) {
  const resultIcons = [TrendingUp, Users, Zap];
  const ResultIcon = resultIcons[index % resultIcons.length];

  return (
    <motion.article
      variants={cardVariants}
      transition={{
        duration: 0.6,
      }}
      className="group overflow-hidden border border-white/[0.08] bg-[#141414] transition duration-500 hover:-translate-y-1 hover:border-yellow-400/35 hover:bg-[#171717]"
    >
      {/* Success Story Image */}
      <a
        href={story.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${story.title}`}
        className="relative block h-[260px] overflow-hidden sm:h-[300px]"
      >
        <Image
          src={story.image}
          alt={story.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-[1.06]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition duration-300 group-hover:border-yellow-400 group-hover:bg-yellow-400 group-hover:text-black">
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>

        
      </a>

      {/* Success Story Content */}
      <div className="p-6 sm:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-yellow-400">
          {story.category}
        </p>

        <h3 className="mt-4 text-2xl font-semibold leading-tight text-white">
          {story.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-white/55">
          {story.description}
        </p>

        {/* Result */}
        <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-yellow-400/10 text-yellow-400">
            <ResultIcon size={18} />
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Project Result
            </p>

            <p className="mt-1 text-sm font-semibold text-white">
              {story.result}
            </p>
          </div>
        </div>

        <a
          href={story.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:text-yellow-400"
        >
          View Success Story

          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover/link:translate-x-1.5"
          />
        </a>
      </div>
    </motion.article>
  );
}

type PortfolioProjectCardProps = {
  project: PortfolioProject;
  index: number;
};

function PortfolioProjectCard({
  project,
  index,
}: PortfolioProjectCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      transition={{
        duration: 0.6,
      }}
      className="group overflow-hidden border border-white/[0.08] bg-[#141414] transition duration-500 hover:-translate-y-1 hover:border-yellow-400/35 hover:bg-[#171717]"
    >
      {/* Project Image */}
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} project`}
        className="relative block h-[280px] overflow-hidden sm:h-[340px] lg:h-[390px]"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-700 group-hover:scale-[1.06]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

        <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition duration-300 group-hover:border-yellow-400 group-hover:bg-yellow-400 group-hover:text-black sm:h-12 sm:w-12">
          <ExternalLink
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>

        
      </a>

      {/* Project Details */}
      <div className="p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-yellow-400 sm:text-xs">
          {project.category}
        </p>

        <div className="mt-4 flex items-start justify-between gap-5">
          <h3 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
            {project.title}
          </h3>

          {/* Project Arrow */}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition duration-300 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black"
          >
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        <p className="mt-4 text-sm leading-7 text-white/55">
          {project.description}
        </p>

     
        

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:text-yellow-400"
        >
          View Project

          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover/link:translate-x-1.5"
          />
        </a>
      </div>
    </motion.article>
  );
}