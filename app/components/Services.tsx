"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const servicesBackgroundImage = "/images/about1.png";
const ctaBackgroundImage = "/images/contact1.png";

type Service = {
  image: string;
  title: string;
  description: string;
};

type ServicePhase = {
  number: string;
  title: string;
  description: string;
  services: Service[];
};

const servicePhases: ServicePhase[] = [
  {
    number: "PHASE 01",
    title: "Foundation & Brand Architecture",
    description:
      "Build a strong foundation for your business with strategic planning, legal setup, brand identity, and market positioning. We establish the core infrastructure that prepares your business for sustainable growth and long-term success.",
    services: [
      {
        image: "/images/services/Icon.png",
        title: "LLC / LTD Registration",
        description:
          "Jurisdictional corporate structuring aligned to specific fiscal frameworks.",
      },
      {
        image: "/images/services/Icon-1.png",
        title: "Federal Trademark Filing",
        description:
          "Comprehensive protection for your brand identity and intellectual assets.",
      },
      {
        image: "/images/services/Icon-2.png",
        title: "Premium Domain Acquisition",
        description:
          "Securing digital real estate to anchor institutional authority.",
      },
      {
        image: "/images/services/Icon-3.png",
        title: "Strategic Brand Naming",
        description:
          "Linguistics and psychological targeting for global market fit.",
      },
      {
        image: "/images/services/Icon.png",
        title: "Logo & Identity Visual System",
        description:
          "High-end vector graphics, typography, and premium brand assets.",
      },
      {
        image: "/images/services/Icon-1.png",
        title: "Market Strategy & Positioning",
        description:
          "Data-backed framework targeting specific high-margin demographics.",
      },
      {
        image: "/images/services/Icon-2.png",
        title: "Social Infrastructure Setup",
        description:
          "Hand-secured, verified, and branded handles across global ecosystems.",
      },
      {
        image: "/images/services/Icon-3.png",
        title: "Corporate Documentation",
        description:
          "Formulating internal operational agreements, compliance protocols, and frameworks.",
      },
      {
        image: "/images/services/Icon-8.png",
        title: "Software Development",
        description:
          "We build secure, scalable, and high-performance software solutions tailored to your business needs. From custom web applications to enterprise systems, our development focuses on functionality, reliability, and long-term scalability.",
      },
      {
        image: "/images/services/Icon-9.png",
        title: "App Development",
        description:
          "Create powerful mobile applications that deliver seamless user experiences across iOS and Android. We design and develop intuitive, feature-rich apps that help businesses engage customers, streamline operations, and accelerate growth.",
      },
    ],
  },
  {
    number: "PHASE 02",
    title: "Infrastructure & Global Supply Chain",
    description:
      "Develop products, digital commerce infrastructure, and baseline operations through professional sourcing, manufacturing, packaging, technology, inventory planning, and business system integrations.",
    services: [
      {
        image: "/images/services/icon-4.png",
        title: "Direct Product Sourcing",
        description:
          "Identifying raw or bespoke products based on market arbitrage opportunities.",
      },
      {
        image: "/images/services/icon-5.png",
        title: "Manufacturer Negotiations",
        description:
          "Negotiating directly with trusted manufacturers to secure competitive production costs.",
      },
      {
        image: "/images/services/icon-6.png",
        title: "Product R&D & Prototyping",
        description:
          "Developing, testing, and refining products before mass production begins.",
      },
      {
        image: "/images/services/icon-7.png",
        title: "Luxury Packaging Design",
        description:
          "Designing premium packaging that enhances perceived value and customer experience.",
      },
      {
        image: "/images/services/Icon-10.png",
        title: "Enterprise Website Development",
        description:
          "Building high-performance websites optimized for credibility, speed, and conversions.",
      },
      {
        image: "/images/services/Icon-11.png",
        title: "Shopify / eCommerce Setup",
        description:
          "Developing scalable online stores with optimized checkout experiences.",
      },
      {
        image: "/images/services/Icon-12.png",
        title: "Inventory Planning",
        description:
          "Implementing forecasting systems that reduce stock shortages and excess inventory.",
      },
      {
        image: "/images/services/Icon-13.png",
        title: "ERP & Backend Integration",
        description:
          "Connecting business operations through integrated inventory, finance, and CRM systems.",
      },
    ],
  },
  {
    number: "PHASE 03",
    title: "Launch & Aggressive Scale",
    description:
      "Bring your business to market with confidence through strategic marketing, logistics, fulfillment, creative production, and operational support. We help you launch efficiently while building the systems needed for continuous growth.",
    services: [
      {
        image: "/images/services/Icon-14.png",
        title: "Commercial Photography",
        description:
          "Creating premium product photography, lifestyle imagery, and visual assets.",
      },
      {
        image: "/images/services/Icon-15.png",
        title: "Global Freight & Shipping",
        description:
          "Managing international logistics, customs clearance, and worldwide product delivery.",
      },
      {
        image: "/images/services/icon-6.png",
        title: "3PL Fulfillment Setup",
        description:
          "Automating order fulfillment through professional third-party logistics providers.",
      },
      {
        image: "/images/services/Icon-16.png",
        title: "Omnichannel Marketing",
        description:
          "Managing advertising across Meta, Google, TikTok, email, and SMS channels.",
      },
      {
        image: "/images/services/Icon-17.png",
        title: "Infrastructure Maintenance",
        description:
          "Maintaining websites, digital systems, security, and ongoing platform performance.",
      },
      {
        image: "/images/services/Icon-18.png",
        title: "Creative Design Support",
        description:
          "Producing visual assets for advertisements, social media, campaigns, websites, and marketing materials.",
      },
      {
        image: "/images/services/Icon-19.png",
        title: "Inventory Coordination",
        description:
          "Coordinating stock levels, replenishment, order flow, and inventory movement during business growth.",
      },
      {
        image: "/images/services/Icon-12.png",
        title: "Dedicated Remote Team",
        description:
          "Providing professional remote specialists to support daily business operations and administration.",
      },
    ],
  },
  {
    number: "PHASE 04",
    title: "Business Automation & Growth",
    description:
      "Scale beyond the launch with dedicated teams, automation systems, and ongoing optimization. We implement the people, processes, and technology that enable your business to operate efficiently and grow with minimal day-to-day involvement.",
    services: [
      {
        image: "/images/services/Icon-10.png",
        title: "Dedicated Software Developer",
        description:
          "Maintaining your website, digital systems, integrations, and technical infrastructure.",
      },
      {
        image: "/images/services/Icon-20.png",
        title: "Meta Marketing Team",
        description:
          "Managing advertising campaigns focused on customer acquisition and business growth.",
      },
      {
        image: "/images/services/Icon-21.png",
        title: "Dedicated Graphic Designer",
        description:
          "Producing premium creative assets that strengthen your brand across every platform.",
      },
      {
        image: "/images/services/Icon-22.png",
        title: "Business Automation",
        description:
          "Implementing automation systems that streamline operations and reduce manual work.",
      },
      {
        image: "/images/services/Icon-23.png",
        title: "CRM & Workflow Integration",
        description:
          "Connecting customer management, sales pipelines, and internal business processes.",
      },
      {
        image: "/images/services/Icon-24.png",
        title: "Email Marketing Automation",
        description:
          "Building automated email campaigns that improve customer retention and engagement.",
      },
      {
        image: "/images/services/Icon-25.png",
        title: "Performance Optimization",
        description:
          "Continuously improving conversions, marketing performance, and operational efficiency.",
      },
      {
        image: "/images/services/Icon-26.png",
        title: "Growth Strategy",
        description:
          "Providing ongoing optimization, scaling strategies, and long-term business planning.",
      },
    ],
  },
];

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

function getPhaseIndexFromUrl(): number | null {
  if (typeof window === "undefined") {
    return null;
  }

  const searchParams = new URLSearchParams(window.location.search);
  const phaseValue = searchParams.get("phase");

  if (!phaseValue) {
    return null;
  }

  const requestedPhase = Number(phaseValue);

  if (
    !Number.isInteger(requestedPhase) ||
    requestedPhase < 1 ||
    requestedPhase > servicePhases.length
  ) {
    return null;
  }

  return requestedPhase - 1;
}

export default function Services() {
  const [activePhase, setActivePhase] = useState(0);

  const selectedPhase = servicePhases[activePhase];

  const progress =
    servicePhases.length > 1
      ? (activePhase / (servicePhases.length - 1)) * 100
      : 0;

  useEffect(() => {
    const phaseIndex = getPhaseIndexFromUrl();

    if (phaseIndex === null) {
      return;
    }

    setActivePhase(phaseIndex);

    const scrollTimer = window.setTimeout(() => {
      document.getElementById("service-phases")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 300);

    return () => {
      window.clearTimeout(scrollTimer);
    };
  }, []);

  useEffect(() => {
    function handleBrowserNavigation() {
      const phaseIndex = getPhaseIndexFromUrl();

      if (phaseIndex !== null) {
        setActivePhase(phaseIndex);
      }
    }

    window.addEventListener("popstate", handleBrowserNavigation);

    return () => {
      window.removeEventListener("popstate", handleBrowserNavigation);
    };
  }, []);

  function handlePhaseChange(index: number) {
    if (index < 0 || index >= servicePhases.length) {
      return;
    }

    setActivePhase(index);

    const newUrl = new URL(window.location.href);
    newUrl.searchParams.set("phase", String(index + 1));

    window.history.replaceState({}, "", newUrl.toString());
  }

  return (
    <main className="overflow-hidden bg-[#111111] text-white">
      {/* Services Hero */}
      <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-white/10 pt-24 sm:min-h-[420px] lg:min-h-[470px]">
        <Image
          src={servicesBackgroundImage}
          alt="ON Corporations services"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/60 to-[#111111]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 text-center lg:px-10">
          <motion.h1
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
              delay: 0.1,
            }}
            className="text-4xl font-black uppercase tracking-[0.1em] text-white sm:text-5xl md:text-7xl"
          >
            Our Services
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.2,
            }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base"
          >
            End-to-end business solutions designed to build, launch, automate,
            and scale your brand with confidence.
          </motion.p>
        </div>
      </section>

      {/* Interactive Phase Navigation */}
      <section
        id="service-phases"
        className="scroll-mt-24 border-b border-white/10 bg-[#111111]"
      >
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            {/* Desktop Phase Navigation */}
            <div className="relative hidden lg:block">
              <div className="absolute left-[12.5%] right-[12.5%] top-[23px] h-px bg-white/10" />

              <motion.div
                initial={false}
                animate={{
                  width: `${progress * 0.75}%`,
                }}
                transition={{
                  duration: 0.5,
                  ease: "easeInOut",
                }}
                className="absolute left-[12.5%] top-[23px] h-px bg-yellow-400"
              />

              <div className="relative grid grid-cols-4">
                {servicePhases.map((phase, index) => {
                  const isActive = activePhase === index;
                  const isCompleted = index < activePhase;

                  return (
                    <button
                      key={phase.number}
                      type="button"
                      onClick={() => handlePhaseChange(index)}
                      aria-label={`Open ${phase.number}: ${phase.title}`}
                      aria-pressed={isActive}
                      className="group relative flex flex-col items-center px-3 text-center"
                    >
                      <motion.span
                        initial={false}
                        animate={{
                          scale: isActive ? 1.15 : 1,
                        }}
                        transition={{
                          duration: 0.3,
                        }}
                        className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border text-xs font-bold transition duration-300 ${
                          isActive
                            ? "border-yellow-400 bg-yellow-400 text-black shadow-[0_0_30px_rgba(250,204,21,0.25)]"
                            : isCompleted
                              ? "border-yellow-400 bg-[#171717] text-yellow-400"
                              : "border-white/15 bg-[#171717] text-white/40 group-hover:border-yellow-400/50 group-hover:text-yellow-400"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </motion.span>

                      <span
                        className={`mt-5 text-xs font-semibold uppercase tracking-[0.22em] transition-colors duration-300 ${
                          isActive
                            ? "text-yellow-400"
                            : "text-white/45 group-hover:text-white/75"
                        }`}
                      >
                        {phase.number}
                      </span>

                      <span
                        className={`mt-2 max-w-[220px] text-sm font-medium leading-6 transition-colors duration-300 ${
                          isActive
                            ? "text-white"
                            : "text-white/40 group-hover:text-white/65"
                        }`}
                      >
                        {phase.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile and Tablet Phase Navigation */}
            <div className="lg:hidden">
              <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {servicePhases.map((phase, index) => {
                  const isActive = activePhase === index;

                  return (
                    <button
                      key={phase.number}
                      type="button"
                      onClick={() => handlePhaseChange(index)}
                      aria-label={`Open ${phase.number}: ${phase.title}`}
                      aria-pressed={isActive}
                      className={`min-w-[220px] snap-center rounded-xl border px-5 py-4 text-left transition duration-300 ${
                        isActive
                          ? "border-yellow-400/50 bg-yellow-400/[0.07]"
                          : "border-white/10 bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${
                            isActive
                              ? "border-yellow-400 bg-yellow-400 text-black"
                              : "border-white/15 text-white/50"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                            isActive
                              ? "text-yellow-400"
                              : "text-white/45"
                          }`}
                        >
                          {phase.number}
                        </span>
                      </div>

                      <p
                        className={`mt-3 text-sm font-semibold leading-6 ${
                          isActive ? "text-white" : "text-white/55"
                        }`}
                      >
                        {phase.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Selected Phase Content */}
      <section className="min-h-[700px] border-b border-white/10 bg-[#111111]">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPhase.number}
            initial={{
              opacity: 0,
              y: 22,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -15,
            }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
            }}
          >
            {/* Phase Header */}
            <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 sm:pb-14 sm:pt-20 lg:px-10 lg:pb-16 lg:pt-24">
              <div className="max-w-5xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-yellow-400/20 bg-yellow-400/[0.05] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-yellow-400">
                    {selectedPhase.number}
                  </span>

                  <span className="h-px w-12 bg-yellow-400/30" />
                </div>

                <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
                  {selectedPhase.title}
                </h2>

                <p className="mt-5 max-w-4xl text-sm leading-7 text-white/55 sm:text-base">
                  {selectedPhase.description}
                </p>

                <a
                  href="/contact#contact-form"
                  className="group mt-7 inline-flex items-center justify-center gap-2 rounded-sm bg-yellow-400 px-5 py-3 text-xs font-semibold text-black transition hover:bg-yellow-300 sm:text-sm"
                >
                  Start Your Business

                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>

            {/* Service Cards */}
            <motion.div
              key={`grid-${selectedPhase.number}`}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              className="mx-auto grid max-w-7xl grid-cols-1 border-l border-t border-white/[0.07] sm:grid-cols-2 lg:grid-cols-4"
            >
              {selectedPhase.services.map((service, index) => {
                const isWide =
                  activePhase === 0 &&
                  index >= selectedPhase.services.length - 2;

                return (
                  <ServiceCard
                    key={`${selectedPhase.number}-${service.title}`}
                    service={service}
                    isWide={isWide}
                  />
                );
              })}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden border-y border-white/10 py-20 sm:py-24 lg:py-28">
        <Image
          src={ctaBackgroundImage}
          alt="Start your business with ON Corporations"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />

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
          }}
          transition={{
            duration: 0.7,
          }}
          className="relative z-10 mx-auto max-w-4xl px-6 text-center"
        >
          <div className="relative mx-auto h-14 w-14 overflow-hidden rounded-lg bg-yellow-400">
            <Image
              src="/images/logo1.png"
              alt="ON Corporations"
              fill
              sizes="56px"
              className="object-contain p-3"
            />
          </div>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Build More Than a Brand. Build an Enterprise.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            From strategy and brand development to manufacturing, global
            operations, and business automation, ON CORPORATIONS delivers
            end-to-end solutions that transform ambitious ideas into scalable,
            high-performance businesses.
          </p>

          <a
            href="/contact#contact-form"
            className="group mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-yellow-400 px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-yellow-300"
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

type ServiceCardProps = {
  service: Service;
  isWide?: boolean;
};

function ServiceCard({
  service,
  isWide = false,
}: ServiceCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      transition={{
        duration: 0.45,
      }}
      className={`group flex min-h-[225px] flex-col border-b border-r border-white/[0.07] bg-[#131313] px-6 py-8 transition-colors duration-300 hover:bg-[#181818] sm:min-h-[240px] sm:px-7 sm:py-9 ${
        isWide ? "lg:col-span-2" : ""
      }`}
    >
      <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-md bg-[#1b1b18]">
        <Image
          src={service.image}
          alt={`${service.title} icon`}
          width={100}
          height={100}
          className="h-[70px] w-[70px] object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-6 text-sm font-semibold leading-6 text-white sm:text-[15px]">
        {service.title}
      </h3>

      <p
        className={`mt-2.5 text-xs leading-6 text-white/55 sm:text-[13px] ${
          isWide ? "max-w-xl" : "max-w-[280px]"
        }`}
      >
        {service.description}
      </p>
    </motion.article>
  );
}