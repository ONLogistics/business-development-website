"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CircleCheck,
  Globe2,
  Lightbulb,
  Target,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

const storyItems = [
  {
    number: "01",
    title: "Vision",
    description:
"Every successful enterprise begins with a clear vision, but transforming that vision into a profitable business requires strategic planning and expert execution. ON CORPORATIONS was founded to bridge that gap by providing entrepreneurs with a complete business development ecosystem. Rather than offering isolated services, we create institutional-grade businesses designed for scalability, operational excellence, and long-term enterprise value. Our mission is to simplify the journey from idea to industry leader by becoming the strategic partner behind every stage of growth."  },
  {
    number: "02",
    title: "Build",
    description:
"Building a successful business requires far more than a great product. Our team develops every critical component needed to establish a strong market presence, including corporate formation, brand strategy, visual identity, product sourcing, manufacturing, packaging, eCommerce development, and digital infrastructure. Every element is carefully engineered to work together, creating a cohesive business foundation that is ready for launch and built to support sustainable growth."  },
  {
    number: "03",
    title: "Launch",
    description:
"Execution is where planning becomes reality. We coordinate every aspect of the launch process, from production and inventory management to logistics, fulfillment, marketing, and customer acquisition. By managing every moving part under one strategic framework, we ensure businesses enter the market efficiently, professionally, and with the infrastructure required to compete from day one. Our focus is not simply launching products—it is launching businesses prepared for long-term success."  },
  {
    number: "04",
    title: "Scale",
    description:
"Growth requires systems, not guesswork. As businesses gain momentum, we implement scalable operational frameworks that allow them to expand without compromising quality or efficiency. From automation and backend integrations to global supply chain management, fulfillment operations, and performance optimization, we build the infrastructure that enables businesses to grow confidently into new markets while maintaining operational excellence."  },
  {
    number: "05",
    title: "Optimize",
    description:
"Long-term success depends on continuous improvement. We regularly evaluate business performance, refine operational processes, optimize customer experiences, strengthen marketing strategies, and improve overall efficiency. Through data-driven decision-making and strategic optimization, we help businesses increase profitability, streamline operations, and remain competitive in constantly evolving markets. Every improvement contributes to a stronger, more resilient enterprise."  },
  {
    number: "06",
    title: "Lead",
    description:
"Our commitment extends far beyond launch. We work alongside our clients as long-term strategic partners, helping them expand into new markets, strengthen their competitive advantage, and create businesses with lasting enterprise value. By combining corporate strategy, global execution, operational expertise, and continuous innovation, ON CORPORATIONS empowers ambitious entrepreneurs to build industry-leading companies that are designed not only to succeed today, but to thrive for years to come."  },
];

const benefits = [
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
          alt="About ON Corporation"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-[#111111]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 text-center lg:px-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-semibold uppercase tracking-[0.35em] text-yellow-400 sm:text-sm"
          >
            Who we are
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-5 text-4xl font-black uppercase tracking-[0.08em] sm:text-5xl md:text-7xl"
          >
            About Us
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-white/60 sm:text-base"
          >
            
            We build institutional-grade businesses designed to launch, scale, and create long-term enterprise value. From strategy and branding to manufacturing, operations, and global expansion, we become the infrastructure behind your success.
          </motion.p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              About ON Corporation
            </h2>

            

            <div className="mt-7 space-y-5 text-sm leading-7 text-white/55 sm:text-base">
              <p>
                ON CORPORATIONS is a full-service business development agency specializing in the creation, deployment, and growth of product-based businesses.
<br />
Our integrated approach combines corporate strategy, brand development, full-stack software development, global manufacturing, eCommerce, logistics, and operational systems into one seamless execution model.
<br />
From scalable web and mobile applications to complete digital platforms, we build technology solutions that empower businesses to operate efficiently, innovate faster, and deliver exceptional customer experiences.
<br/>
Rather than delivering individual services, we create complete commercial ecosystems designed for sustainable growth, scalability, and long-term market leadership.
              </p>
                
            </div>

          
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-yellow-400/5 blur-3xl" />

            <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#181818] sm:min-h-[520px]">
              <Image
                src="/images/about.png"
                alt="ON Corporation business development team"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            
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
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Our Story
            </h2>

           
          </motion.div>

          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:mt-16 lg:gap-y-16">
            {storyItems.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                }}
                className="group border-t border-white/10 pt-7"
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
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Why choose ON Corp.
             
            </h2>
          </motion.div>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
  {benefits.map((benefit, index) => (
    <motion.article
      key={benefit.title}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:border-yellow-400/30 hover:bg-white/[0.045] sm:p-8"
    >
      <div className="flex gap-5">
        {/* Custom Icon */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
          <Image
            src={benefit.image}
            alt={benefit.title}
            width={24}
            height={24}
            className="h-8 w-8 object-contain"
          />
        </div>

        {/* Content */}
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
  className="inline-flex w-fit items-center justify-center gap-2 rounded-md bg-yellow-400 px-7 py-4 font-semibold text-black transition hover:bg-yellow-300"
>
  Start your Business
  <ArrowRight size={18} />
</a>
        </div>
      </section>
    </main>
  );
}