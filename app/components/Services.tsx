"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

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
      "Developing products, digital commerce infrastructure, and baseline operations.",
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
          "Managing advertising across Meta, Google, TikTok, Email, and SMS channels.",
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
          "Developing scalable online stores with optimized checkout experiences.",
      },
      {
        image: "/images/services/Icon-19.png",
        title: "Inventory Planning",
        description:
          "Providing continuous graphic design for advertisements, campaigns, and marketing assets.",
      },
      {
        image: "/images/services/Icon-12.png",
        title: "Dedicated Remote Team",
        description:
          "Professional managers supporting daily business operations and administration.",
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

export default function Services() {
  return (
    <main className="overflow-hidden bg-[#111111] text-white">
      {/* Services Hero */}
      <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-white/10 pt-24 sm:min-h-[420px] lg:min-h-[470px]">
        <Image
          src={servicesBackgroundImage}
          alt="ON Corporation services"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/60 to-[#111111]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 text-center lg:px-10">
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
              duration: 0.6,
            }}
            className="text-xs font-semibold uppercase tracking-[0.4em] text-yellow-400 sm:text-sm"
          />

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
            className="mt-5 text-4xl font-black uppercase tracking-[0.1em] text-white sm:text-5xl md:text-7xl"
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

      {/* Service Phases */}
      {servicePhases.map((phase, phaseIndex) => (
        <ServicePhaseSection
          key={phase.number}
          phase={phase}
          phaseIndex={phaseIndex}
        />
      ))}

      {/* Bottom CTA */}
      <section className="relative overflow-hidden border-y border-white/10 py-20 sm:py-24 lg:py-28">
        <Image
          src={ctaBackgroundImage}
          alt="Start your business with ON Corporation"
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
              alt="Business consultation"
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

          {/* Full browser navigation ensures the hash scroll works */}
          <a
            href="/contact#contact-form"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-yellow-400 px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-yellow-300"
          >
            Start Your Business
            <ArrowRight size={17} />
          </a>
        </motion.div>
      </section>
    </main>
  );
}

type ServicePhaseSectionProps = {
  phase: ServicePhase;
  phaseIndex: number;
};

function ServicePhaseSection({
  phase,
  phaseIndex,
}: ServicePhaseSectionProps) {
  const isPhaseOne = phaseIndex === 0;
  const isAlternate = phaseIndex % 2 !== 0;

  return (
    <section
      className={`border-b border-white/10 ${
        isAlternate ? "bg-[#141414]" : "bg-[#111111]"
      }`}
    >
      {/* Phase Header */}
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 sm:pb-14 sm:pt-20 lg:px-10 lg:pb-16 lg:pt-24">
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
          className="max-w-5xl"
        >
          <h2 className="text-2xl font-semibold uppercase leading-tight tracking-[-0.02em] text-white sm:text-3xl lg:text-[34px]">
            {phase.number} - {phase.title}
          </h2>

          <p className="mt-4 max-w-4xl text-sm leading-7 text-white/55">
            {phase.description}
          </p>

          {/* Full browser navigation ensures the hash scroll works */}
          <a
            href="/contact#contact-form"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-sm bg-yellow-400 px-5 py-3 text-xs font-semibold text-black transition hover:bg-yellow-300 sm:text-sm"
          >
            Start Your Business
            <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>

      {/* Flat Services Grid */}
      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.05,
        }}
        className="mx-auto grid max-w-7xl grid-cols-1 border-l border-t border-white/[0.07] sm:grid-cols-2 lg:grid-cols-4"
      >
        {phase.services.map((service, index) => {
          const isWide =
            isPhaseOne && index >= phase.services.length - 2;

          return (
            <ServiceCard
              key={service.title}
              service={service}
              isWide={isWide}
            />
          );
        })}
      </motion.div>
    </section>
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
      className={`group min-h-[225px] border-b border-r border-white/[0.07] bg-[#131313] px-6 py-8 transition-colors duration-300 hover:bg-[#181818] sm:min-h-[240px] sm:px-7 sm:py-9 ${
        isWide ? "lg:col-span-2" : ""
      }`}
    >
      {/* Icon */}
      <div className="relative flex h-20 w-20 items-center justify-center rounded-md bg-[#1b1b18]">
        <Image
          src={service.image}
          alt={`${service.title} icon`}
          width={52}
          height={52}
          className="h-[100px] w-[100px] object-contain"
        />
      </div>

      {/* Title */}
      <h3 className="mt-6 text-sm font-semibold leading-6 text-white sm:text-[15px]">
        {service.title}
      </h3>

      {/* Description */}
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