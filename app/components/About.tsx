"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

type StoryItem = {
  number: string;
  title: string;
  description: string;
};

type Benefit = {
  image: string;
  title: string;
  description: string;
};

const storyItems: StoryItem[] = [
  {
    number: "01",
    title: "Vision",
    description:
      "Every successful enterprise begins with a clear vision, but transforming that vision into a profitable business requires strategic planning and expert execution. ON CORPORATIONS was founded to bridge that gap by providing entrepreneurs with a complete business development ecosystem. Rather than offering isolated services, we create institutional-grade businesses designed for scalability, operational excellence, and long-term enterprise value. Our mission is to simplify the journey from idea to industry leader by becoming the strategic partner behind every stage of growth.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Building a successful business requires far more than a great product. Our team develops every critical component needed to establish a strong market presence, including corporate formation, brand strategy, visual identity, product sourcing, manufacturing, packaging, eCommerce development, and digital infrastructure. Every element is carefully engineered to work together, creating a cohesive business foundation that is ready for launch and built to support sustainable growth.",
  },
  {
    number: "03",
    title: "Launch",
    description:
      "Execution is where planning becomes reality. We coordinate every aspect of the launch process, from production and inventory management to logistics, fulfillment, marketing, and customer acquisition. By managing every moving part under one strategic framework, we ensure businesses enter the market efficiently, professionally, and with the infrastructure required to compete from day one. Our focus is not simply launching products—it is launching businesses prepared for long-term success.",
  },
  {
    number: "04",
    title: "Scale",
    description:
      "Growth requires systems, not guesswork. As businesses gain momentum, we implement scalable operational frameworks that allow them to expand without compromising quality or efficiency. From automation and backend integrations to global supply chain management, fulfillment operations, and performance optimization, we build the infrastructure that enables businesses to grow confidently into new markets while maintaining operational excellence.",
  },
  {
    number: "05",
    title: "Optimize",
    description:
      "Long-term success depends on continuous improvement. We regularly evaluate business performance, refine operational processes, optimize customer experiences, strengthen marketing strategies, and improve overall efficiency. Through data-driven decision-making and strategic optimization, we help businesses increase profitability, streamline operations, and remain competitive in constantly evolving markets. Every improvement contributes to a stronger, more resilient enterprise.",
  },
  {
    number: "06",
    title: "Lead",
    description:
      "Our commitment extends far beyond launch. We work alongside our clients as long-term strategic partners, helping them expand into new markets, strengthen their competitive advantage, and create businesses with lasting enterprise value. By combining corporate strategy, global execution, operational expertise, and continuous innovation, ON CORPORATIONS empowers ambitious entrepreneurs to build industry-leading companies that are designed not only to succeed today, but to thrive for years to come.",
  },
];

const benefits: Benefit[] = [
  {
    image: "/images/1 icon .png",
    title: "Focused Business Strategy",
    description:
      "Every project begins with a clear understanding of your goals, market, audience, and growth opportunities.",
  },
  {
    image: "/images/icon 2.png",
    title: "Creative Problem Solving",
    description:
      "We combine strategic thinking and creative execution to transform complex business challenges into practical solutions.",
  },
  {
    image: "/images/icon 3.png",
    title: "True Collaboration",
    description:
      "We work closely with you throughout the process, keeping communication clear and decisions aligned with your vision.",
  },
  {
    image: "/images/icon 4.png",
    title: "Built for Real Growth",
    description:
      "Our solutions are designed to strengthen your brand, improve customer experience, and support long-term expansion.",
  },
];

const floatingParticles = [
  {
    left: "18%",
    top: "24%",
    delay: 0,
  },
  {
    left: "78%",
    top: "28%",
    delay: 0.5,
  },
  {
    left: "22%",
    top: "72%",
    delay: 1,
  },
  {
    left: "73%",
    top: "75%",
    delay: 1.4,
  },
  {
    left: "50%",
    top: "12%",
    delay: 1.8,
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function About() {
  return (
    <main className="overflow-hidden bg-[#111111] text-white">
      {/* About Hero */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden border-b border-white/10 pt-28 sm:min-h-[480px] lg:min-h-[520px]">
        <Image
          src="/images/about2.png"
          alt="About ON Corporations"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-[#111111]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 text-center lg:px-10">
          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.6,
            }}
            className="text-xs font-semibold uppercase tracking-[0.35em] text-yellow-400 sm:text-sm"
          >
            Who we are
          </motion.p>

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
            }}
            className="mt-5 text-4xl font-black uppercase tracking-[0.08em] sm:text-5xl md:text-7xl"
          >
            About Us
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.15,
            }}
            className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-white/60 sm:text-base"
          >
            We build institutional-grade businesses designed to launch, scale,
            and create long-term enterprise value. From strategy and branding
            to manufacturing, operations, and global expansion, we become the
            infrastructure behind your success.
          </motion.p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
          {/* Introduction Content */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.65,
            }}
          >
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              About ON Corporation
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-7 text-white/55 sm:text-base">
              <p>
                ON CORPORATIONS is a full-service business development agency
                specializing in the creation, deployment, and growth of
                product-based businesses.
              </p>

              <p>
                Our integrated approach combines corporate strategy, brand
                development, full-stack software development, global
                manufacturing, eCommerce, logistics, and operational systems
                into one seamless execution model.
              </p>

              <p>
                From scalable web and mobile applications to complete digital
                platforms, we build technology solutions that empower
                businesses to operate efficiently, innovate faster, and
                deliver exceptional customer experiences.
              </p>

              <p>
                Rather than delivering individual services, we create complete
                commercial ecosystems designed for sustainable growth,
                scalability, and long-term market leadership.
              </p>
            </div>
          </motion.div>

          {/* Animated Visual */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
            }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-yellow-400/5 blur-3xl" />

            <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#111111] sm:min-h-[520px]">
              {/* Background glow */}
              <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/[0.08] blur-[90px]" />

              {/* Secondary glow */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.25, 0.55, 0.25],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/[0.06] blur-[55px]"
              />

              {/* Background grid */}
              <div className="absolute inset-0 opacity-[0.05]">
                <div className="absolute left-0 top-1/3 h-px w-full bg-white" />
                <div className="absolute left-0 top-2/3 h-px w-full bg-white" />
                <div className="absolute left-1/3 top-0 h-full w-px bg-white" />
                <div className="absolute left-2/3 top-0 h-full w-px bg-white" />
              </div>

              {/* Corner decorations */}
              <div className="absolute left-6 top-6 h-14 w-14 border-l border-t border-yellow-400/30" />

              <div className="absolute bottom-6 right-6 h-14 w-14 border-b border-r border-yellow-400/30" />

              {/* Outer orbit */}
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[330px] w-[330px] rounded-full border border-yellow-400/15 sm:h-[390px] sm:w-[390px]"
              >
                <div className="absolute left-1/2 top-[-5px] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-yellow-400 shadow-[0_0_18px_rgba(250,204,21,0.9)]" />

                <div className="absolute bottom-[24px] right-[32px] h-2 w-2 rounded-full bg-yellow-300/80 shadow-[0_0_14px_rgba(250,204,21,0.7)]" />
              </motion.div>

              {/* Inner orbit */}
              <motion.div
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[245px] w-[245px] rounded-full border border-dashed border-yellow-400/20 sm:h-[290px] sm:w-[290px]"
              >
                <div className="absolute right-[-4px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.75)]" />
              </motion.div>

              {/* Additional orbit */}
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 32,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[190px] w-[190px] rounded-full border border-yellow-400/[0.08] sm:h-[220px] sm:w-[220px]"
              />

              {/* Floating particles */}
              {floatingParticles.map((particle, index) => (
                <motion.span
                  key={`${particle.left}-${particle.top}`}
                  className="absolute h-1.5 w-1.5 rounded-full bg-yellow-400"
                  style={{
                    left: particle.left,
                    top: particle.top,
                  }}
                  animate={{
                    opacity: [0.2, 1, 0.2],
                    scale: [1, 1.8, 1],
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: particle.delay,
                  }}
                />
              ))}

              {/* Horizontal crosshair */}
              <motion.div
                initial={{
                  scaleX: 0,
                  opacity: 0,
                }}
                whileInView={{
                  scaleX: 1,
                  opacity: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1.2,
                }}
                className="absolute left-12 right-12 top-1/2 h-px bg-gradient-to-r from-transparent via-yellow-400/35 to-transparent"
              />

              {/* Vertical crosshair */}
              <motion.div
                initial={{
                  scaleY: 0,
                  opacity: 0,
                }}
                whileInView={{
                  scaleY: 1,
                  opacity: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1.2,
                  delay: 0.2,
                }}
                className="absolute bottom-12 left-1/2 top-12 w-px bg-gradient-to-b from-transparent via-yellow-400/35 to-transparent"
              />

              {/* Central Logo Core */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.7,
                  rotate: -8,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.9,
                  ease: "easeOut",
                }}
                animate={{
                  y: [0, -10, 0],
                }}
                className="relative z-20"
              >
                {/* Pulse ring 1 */}
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="absolute inset-0 rounded-[32px] border border-yellow-400/30"
                />

                {/* Pulse ring 2 */}
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.18, 0, 0.18],
                  }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    delay: 0.5,
                  }}
                  className="absolute inset-0 rounded-[32px] border border-yellow-400/20"
                />

                {/* Logo box */}
                <div className="relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-[28px] border border-yellow-300/40 bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 shadow-[0_0_70px_rgba(250,204,21,0.3)] sm:h-48 sm:w-48">
                  {/* Inner border */}
                  <div className="pointer-events-none absolute inset-[6px] z-20 rounded-[22px] border border-white/20" />

                  {/* Subtle shine */}
                  <motion.div
                    animate={{
                      x: ["-160%", "180%"],
                    }}
                    transition={{
                      duration: 3.8,
                      repeat: Infinity,
                      repeatDelay: 2,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute -left-1/2 top-0 z-20 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  {/* Actual ON logo */}
                  <Image
                    src="/images/logo1.png"
                    alt="ON Corporations logo"
                    width={145}
                    height={145}
                    priority
                    className="relative z-10 h-[115px] w-[115px] object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.25)] sm:h-[140px] sm:w-[140px]"
                  />
                </div>
              </motion.div>

              {/* Strategy label */}
              <motion.div
                animate={{
                  y: [0, -7, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-4 top-1/2 z-30 rounded-lg border border-white/10 bg-black/65 px-3 py-2 shadow-xl backdrop-blur-md sm:left-10"
              >
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Strategy
                </p>

                <p className="mt-1 text-xs font-semibold text-yellow-400">
                  Business Growth
                </p>
              </motion.div>

              {/* Execution label */}
              <motion.div
                animate={{
                  y: [0, 8, 0],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-10 right-4 z-30 rounded-lg border border-white/10 bg-black/65 px-3 py-2 shadow-xl backdrop-blur-md sm:right-10"
              >
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Execution
                </p>

                <p className="mt-1 text-xs font-semibold text-yellow-400">
                  Global Solutions
                </p>
              </motion.div>

              {/* Bottom status */}
              <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-yellow-400/15 bg-black/60 px-3 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-60" />

                  <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-400" />
                </span>

                <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Business System Active
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="border-y border-white/10 bg-[#151515] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.65,
            }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
              How we build
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Our Story
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">
              Our process transforms ambitious ideas into structured,
              scalable, and professionally managed businesses.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:mt-16 lg:gap-y-16">
            {storyItems.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                }}
                className="group border-t border-white/10 pt-7 transition-colors duration-300 hover:border-yellow-400/30"
              >
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-black leading-none text-yellow-400 sm:text-5xl">
                    {item.number}
                  </span>

                  <h3 className="pb-1 text-lg font-semibold text-yellow-400">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/50">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.65,
            }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
              Our advantage
            </p>

            <h2 className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Why Choose ON Corporations?
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {benefits.map((benefit, index) => (
              <motion.article
                key={benefit.title}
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
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-yellow-400/30 hover:bg-white/[0.045] sm:p-8"
              >
                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-yellow-400/10 bg-yellow-400/[0.04]">
                    <Image
                      src={benefit.image}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/50">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10 bg-[#151515] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400 sm:text-sm">
              Your next chapter
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
              You have the idea. We help you build the company around it.
            </h2>
          </div>

          <a
            href="/contact#contact-form"
            className="group inline-flex w-fit items-center justify-center gap-2 rounded-md bg-yellow-400 px-7 py-4 font-semibold text-black transition hover:bg-yellow-300"
          >
            Start Your Business

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </section>
    </main>
  );
}