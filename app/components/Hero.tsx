"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      {/* Background Image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Business development hero background"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-black/35" />

      {/* Lamp */}
      <div
        className="
          absolute z-40
          left-[18%] top-[70px]
          sm:left-[24%] sm:top-[65px]
          md:left-[260px] md:top-[60px]
          lg:left-[350px]
        "
      >
        <Image
          src="/images/lamp.png"
          alt="Spotlight lamp"
          width={120}
          height={120}
          priority
          className="
            h-auto object-contain
            w-[72px]
            sm:w-[90px]
            md:w-[105px]
            lg:w-[120px]
          "
        />
      </div>

      {/* Light Beam */}
      <motion.div
        className="
          absolute z-30 origin-top
          left-[20%] top-[112px]
          sm:left-[27%] sm:top-[118px]
          md:left-[305px] md:top-[118px]
          lg:left-[400px]
        "
        style={{
          transform: "rotate(-2deg)",
          transformOrigin: "top center",
        }}
        animate={{
          opacity: [1, 0.15, 0.95, 0.25, 1, 0.4, 1],
          filter: [
            "brightness(1)",
            "brightness(0.25)",
            "brightness(1.35)",
            "brightness(0.45)",
            "brightness(1.15)",
            "brightness(0.65)",
            "brightness(1)",
          ],
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: "linear",
          times: [0, 0.08, 0.14, 0.22, 0.38, 0.55, 1],
        }}
      >
        <Image
          src="/images/light.png"
          alt="Spotlight beam"
          width={580}
          height={760}
          priority
          className="
            pointer-events-none h-auto object-contain
            w-[230px]
            sm:w-[290px]
            md:w-[330px]
            lg:w-[380px]
          "
        />
      </motion.div>

      {/* Bottom Gradient */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-[48%] bg-gradient-to-t from-black via-black/80 to-transparent" />

      {/* Hero Content */}
      <div
        className="
          relative z-50 flex min-h-screen items-end justify-center
          px-5 pb-7 pt-28
          sm:px-6 sm:pb-8
          md:pb-10 md:pt-32
          lg:px-10
        "
      >
        <div className="mx-auto w-full max-w-6xl text-center">
          <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Become A CEO
          </h1>

          <p className="mx-auto mt-4 max-w-4xl text-sm leading-6 text-gray-300 sm:text-base sm:leading-7 md:text-lg">
            We help influencers, creators, startups and businesses launch, grow
            and scale through branding, business development, digital marketing
            and technology solutions.
          </p>
        </div>
      </div>
    </section>
  );
}