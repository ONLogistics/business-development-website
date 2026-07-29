"use client";

import Image from "next/image";
import {
  ArrowRight,
  ExternalLink,
  TrendingUp,
  Users,
  Zap,
  Landmark,
  ChartNoAxesCombined,
  Rocket,
  Crown,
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
    result: "Product Manufacture",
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
    <main className="overflow-x-hidden bg-[#101010] text-white">
      {/* Hero Section */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden border-b border-white/10 px-4 pb-20 pt-32 sm:min-h-[600px] sm:px-6 lg:min-h-[680px] lg:px-10">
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

          <GrowthIntelligenceGraph />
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

const growthPhases = [
  {
    label: "Foundation",
    Icon: Landmark,
  },
  {
    label: "Momentum",
    Icon: ChartNoAxesCombined,
  },
  {
    label: "Expansion",
    Icon: Rocket,
  },
  {
    label: "Acceleration",
    Icon: Zap,
  },
  {
    label: "Leadership",
    Icon: Crown,
  },
];

const growthMilestones = [
  {
    x: 285,
    y: 176,
    label: "Launch",
    value: "+120%",
  },
  {
    x: 487,
    y: 112,
    label: "Scale",
    value: "+280%",
  },
  {
    x: 685,
    y: 62,
    label: "Growth",
    value: "+430%",
  },
  {
    x: 888,
    y: 25,
    label: "Impact",
    value: "+620%",
  },
];

function GrowthIntelligenceGraph() {
  return (
    <div className="relative mx-auto mt-10 w-full max-w-5xl">
      {/* Status Badge */}
      <motion.div
        initial={{
          opacity: 0,
          x: 18,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 0.6,
          delay: 0.45,
        }}
        className="mb-5 flex justify-center sm:justify-end"
      >
        <div className="flex items-center gap-3 rounded-xl border border-yellow-400/25 bg-black/70 px-4 py-3 shadow-[0_0_30px_rgba(250,204,21,0.08)] backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-60" />

            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-yellow-400" />
          </span>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/80 sm:text-[10px]">
              Growth Signal Active
            </p>

            <p className="mt-0.5 text-[9px] text-white/35">
              Real-time business intelligence
            </p>
          </div>

          <svg
            viewBox="0 0 42 22"
            className="ml-2 h-5 w-9"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 12H8L11 5L15 18L20 2L24 15L28 9L31 12H41"
              stroke="#FACC15"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </motion.div>

      {/* Chart */}
      <div className="relative h-[300px] w-full sm:h-[310px] md:h-[330px]">
        <svg
          viewBox="0 -45 1000 345"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-full w-full overflow-visible"
          aria-label="Business growth chart"
          role="img"
        >
          <defs>
            <filter
              id="intelligence-glow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur
                stdDeviation="8"
                result="blur"
              />

              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter
              id="soft-node-glow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur
                stdDeviation="4"
                result="blur"
              />

              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <linearGradient
              id="growth-line-gradient"
              x1="90"
              y1="225"
              x2="955"
              y2="13"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor="#FACC15"
              />

              <stop
                offset="42%"
                stopColor="#D4A900"
              />

              <stop
                offset="75%"
                stopColor="#FACC15"
              />

              <stop
                offset="100%"
                stopColor="#FFF59D"
              />
            </linearGradient>

            <linearGradient
              id="growth-area-gradient"
              x1="500"
              y1="35"
              x2="500"
              y2="255"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor="#FACC15"
                stopOpacity="0.22"
              />

              <stop
                offset="55%"
                stopColor="#FACC15"
                stopOpacity="0.07"
              />

              <stop
                offset="100%"
                stopColor="#FACC15"
                stopOpacity="0"
              />
            </linearGradient>

            <linearGradient
              id="scan-gradient"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop
                offset="0%"
                stopColor="#FACC15"
                stopOpacity="0"
              />

              <stop
                offset="50%"
                stopColor="#FFF59D"
                stopOpacity="0.7"
              />

              <stop
                offset="100%"
                stopColor="#FACC15"
                stopOpacity="0"
              />
            </linearGradient>

            <path
              id="premium-growth-path"
              d="M90 225 C130 220 155 228 190 207 C225 186 252 194 285 176 C320 157 350 167 385 145 C420 123 452 137 487 112 C520 89 553 108 588 88 C620 68 650 81 685 62 C720 44 750 59 785 43 C820 27 850 39 888 25 C915 15 935 24 955 13"
            />
          </defs>

          {/* Grid */}
          <g opacity="0.075">
            {[45, 90, 135, 180, 225].map((y) => (
              <line
                key={`horizontal-${y}`}
                x1="90"
                y1={y}
                x2="955"
                y2={y}
                stroke="white"
                strokeDasharray="4 5"
              />
            ))}

            {[190, 320, 450, 580, 710, 840, 955].map(
              (x) => (
                <line
                  key={`vertical-${x}`}
                  x1={x}
                  y1="25"
                  x2={x}
                  y2="225"
                  stroke="white"
                />
              )
            )}
          </g>

          {/* Gold Axes */}
          <motion.path
            d="M90 25V225H955"
            stroke="#FACC15"
            strokeWidth="1.25"
            opacity="0.55"
            initial={{
              pathLength: 0,
            }}
            whileInView={{
              pathLength: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.15,
              ease: "easeInOut",
            }}
          />

          {/* Axis Values */}
          <g
            fill="white"
            fontSize="10"
            opacity="0.3"
            textAnchor="end"
          >
            <text
              x="76"
              y="229"
            >
              0
            </text>

            <text
              x="76"
              y="184"
            >
              25
            </text>

            <text
              x="76"
              y="139"
            >
              50
            </text>

            <text
              x="76"
              y="94"
            >
              75
            </text>

            <text
              x="76"
              y="49"
            >
              100
            </text>
          </g>

          <text
            x="29"
            y="145"
            fill="white"
            fontSize="9"
            opacity="0.22"
            textAnchor="middle"
            transform="rotate(-90 29 145)"
          >
            BUSINESS GROWTH
          </text>

          {/* Area Under Curve */}
          <motion.path
            d="M90 225 C130 220 155 228 190 207 C225 186 252 194 285 176 C320 157 350 167 385 145 C420 123 452 137 487 112 C520 89 553 108 588 88 C620 68 650 81 685 62 C720 44 750 59 785 43 C820 27 850 39 888 25 C915 15 935 24 955 13 L955 225 L90 225 Z"
            fill="url(#growth-area-gradient)"
            initial={{
              opacity: 0,
            }}
            whileInView={{
              opacity: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.1,
              delay: 0.55,
            }}
          />

          {/* Decorative Particles */}
          {[
            [145, 207],
            [238, 181],
            [335, 151],
            [430, 125],
            [535, 96],
            [632, 73],
            [736, 52],
            [840, 33],
            [925, 20],
          ].map(([cx, cy], index) => (
            <motion.circle
              key={`particle-${index}`}
              cx={cx}
              cy={cy}
              r="2"
              fill="#FACC15"
              animate={{
                opacity: [0.12, 0.72, 0.12],
                scale: [1, 1.8, 1],
              }}
              transition={{
                duration: 2.3 + index * 0.12,
                repeat: Infinity,
                delay: index * 0.12,
              }}
            />
          ))}

          {/* Curve Glow */}
          <motion.use
            href="#premium-growth-path"
            stroke="#FACC15"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.12"
            filter="url(#intelligence-glow)"
            initial={{
              pathLength: 0,
            }}
            whileInView={{
              pathLength: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 2.4,
              ease: "easeInOut",
            }}
          />

          {/* Main Curve */}
          <motion.use
            href="#premium-growth-path"
            stroke="url(#growth-line-gradient)"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{
              pathLength: 0,
            }}
            whileInView={{
              pathLength: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 2.4,
              ease: "easeInOut",
            }}
          />

          {/* Start Node */}
          <g>
            <circle
              cx="90"
              cy="225"
              r="16"
              fill="#FACC15"
              opacity="0.12"
            />

            <circle
              cx="90"
              cy="225"
              r="7"
              fill="#111111"
              stroke="#FACC15"
              strokeWidth="2.5"
            />

            <circle
              cx="90"
              cy="225"
              r="3.25"
              fill="#FFF59D"
            />
          </g>

          {/* Static Milestones — reliable on iPhone Safari */}
          {growthMilestones.map((node) => (
            <g key={node.label}>
              {/* Vertical Guide Line */}
              <line
                x1={node.x}
                y1={node.y + 8}
                x2={node.x}
                y2="225"
                stroke="#FACC15"
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity="0.35"
              />

              {/* Outer Node Glow */}
              <circle
                cx={node.x}
                cy={node.y}
                r="15"
                fill="#FACC15"
                opacity="0.1"
              />

              {/* Node */}
              <circle
                cx={node.x}
                cy={node.y}
                r="7"
                fill="#111111"
                stroke="#FACC15"
                strokeWidth="2"
              />

              <circle
                cx={node.x}
                cy={node.y}
                r="3"
                fill="#FFF59D"
              />

              {/* Label Card */}
              <g
                transform={`translate(${node.x - 45}, ${
                  node.y - 62
                })`}
              >
                <rect
                  width="90"
                  height="43"
                  rx="8"
                  fill="#151515"
                  stroke="#FACC15"
                  strokeWidth="1"
                  strokeOpacity="0.55"
                />

                <text
                  x="45"
                  y="17"
                  textAnchor="middle"
                  fill="white"
                  fontSize="10"
                  opacity="0.7"
                >
                  {node.label}
                </text>

                <text
                  x="45"
                  y="33"
                  textAnchor="middle"
                  fill="#FACC15"
                  fontSize="12"
                  fontWeight="700"
                >
                  {node.value}
                </text>
              </g>
            </g>
          ))}

          {/* Scanner */}
          <motion.rect
            x="0"
            y="25"
            width="110"
            height="200"
            fill="url(#scan-gradient)"
            opacity="0.08"
            initial={{
              x: -150,
            }}
            animate={{
              x: 1100,
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 1.5,
            }}
          />

          {/* Moving Signal */}
          <g filter="url(#intelligence-glow)">
            <circle
              r="5"
              fill="#FFF59D"
            >
              <animateMotion
                dur="5.5s"
                repeatCount="indefinite"
              >
                <mpath href="#premium-growth-path" />
              </animateMotion>
            </circle>

            <circle
              r="14"
              fill="#FACC15"
              opacity="0.14"
            >
              <animateMotion
                dur="5.5s"
                repeatCount="indefinite"
              >
                <mpath href="#premium-growth-path" />
              </animateMotion>
            </circle>
          </g>

          {/* End Node */}
          <g>
            <circle
              cx="955"
              cy="13"
              r="17"
              fill="#FACC15"
              opacity="0.12"
            />

            <circle
              cx="955"
              cy="13"
              r="7"
              fill="#FACC15"
            />

            <circle
              cx="955"
              cy="13"
              r="3"
              fill="#FFF9C4"
            />
          </g>
        </svg>
      </div>

      {/* Growth Phases */}
      <motion.div
        initial={{
          opacity: 0,
          y: 15,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.7,
          delay: 0.5,
        }}
        className="relative mt-1 grid grid-cols-5 gap-1 border-t border-yellow-400/15 px-1 pt-5 sm:gap-4 sm:px-6"
      >
        <div className="absolute left-[10%] right-[10%] top-[35px] hidden border-t border-dashed border-yellow-400/20 sm:block" />

        {growthPhases.map(({ label, Icon }, index) => (
          <div
            key={label}
            className="relative z-10 flex min-w-0 flex-col items-center text-center"
          >
            <motion.div
              whileHover={{
                y: -4,
                scale: 1.04,
              }}
              transition={{
                duration: 0.22,
              }}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-yellow-400/20 bg-[#131313] text-yellow-400 shadow-[0_0_24px_rgba(250,204,21,0.08)] sm:h-12 sm:w-12"
            >
              <Icon
                className="h-4 w-4 drop-shadow-[0_0_8px_rgba(250,204,21,0.45)] sm:h-5 sm:w-5"
                strokeWidth={1.7}
              />
            </motion.div>

            <span className="mt-2 max-w-full text-[8px] font-medium leading-tight text-white/45 sm:text-[10px]">
              {label}
            </span>

            <motion.span
              className="mt-2 h-px w-8 bg-yellow-400/60 sm:w-12"
              initial={{
                scaleX: 0,
              }}
              whileInView={{
                scaleX: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.4,
                delay: 0.7 + index * 0.1,
              }}
            />
          </div>
        ))}
      </motion.div>
    </div>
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
      transition={{ duration: 0.6 }}
      className="
        group
        relative
        isolate
        flex
        h-full
        flex-col
        overflow-hidden
        bg-[#141414]
        shadow-[0_0_0_1px_rgba(255,255,255,0.08)]
        transition-shadow
        duration-500
        hover:shadow-[0_0_0_1px_rgba(250,204,21,0.35)]
      "
    >
      {/* Image area */}
      <a
        href={story.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${story.title}`}
        className="
          relative
          block
          h-[260px]
          shrink-0
          overflow-hidden
          bg-[#141414]
          sm:h-[300px]
        "
      >
        <Image
          src={story.image}
          alt={story.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="
            block
            select-none
            object-cover
            object-center
          "
          priority={index < 3}
        />

        {/* Hover effect without scaling the image */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-black/0
            transition-colors
            duration-500
            group-hover:bg-black/10
          "
        />

        {/* Permanent gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        {/* Arrow button */}
        <div
          className="
            absolute
            right-5
            top-5
            z-20
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            border
            border-white/15
            bg-black/50
            text-white
            backdrop-blur-md
            transition-colors
            duration-300
            group-hover:border-yellow-400
            group-hover:bg-yellow-400
            group-hover:text-black
          "
        >
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </a>

      {/* Content overlaps image by 2px */}
      <div
        className="
          relative
          z-30
          -mt-[2px]
          flex
          flex-1
          flex-col
          bg-[#141414]
          p-6
          pt-[26px]
          sm:p-7
          sm:pt-[30px]
        "
      >
        {story.category && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-yellow-400">
            {story.category}
          </p>
        )}

        <h3
          className={`text-2xl font-semibold leading-tight text-white ${
            story.category ? "mt-4" : ""
          }`}
        >
          {story.title}
        </h3>

        <p className="mt-4 flex-1 text-sm leading-7 text-white/55">
          {story.description}
        </p>

        {/* Contribution stays aligned at the bottom */}
        <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-yellow-400/10 text-yellow-400">
            <ResultIcon size={18} />
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
              OUR CONTRIBUTION
            </p>

            <p className="mt-1 text-sm font-semibold text-white">
              {story.result}
            </p>
          </div>
        </div>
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
          className="object-cover transition duration-700 ]"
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

     
        

      </div>
    </motion.article>
  );
}