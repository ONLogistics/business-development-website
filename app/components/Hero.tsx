"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-black">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.14),transparent_38%),linear-gradient(to_bottom,#050505,#000000)]" />

      {/* Animated grid */}
      <motion.div
        className="
          absolute inset-0 opacity-[0.16]
          [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]
          [background-size:42px_42px]
        "
        animate={{
          backgroundPosition: ["0px 0px", "42px 42px"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Main glow */}
      <motion.div
        className="
          absolute left-1/2 top-[14%]
          h-[340px] w-[340px]
          -translate-x-1/2 rounded-full
          bg-amber-400/15 blur-[120px]

          sm:h-[440px] sm:w-[440px]
          md:h-[560px] md:w-[560px]
        "
        animate={{
          scale: [0.9, 1.12, 0.9],
          opacity: [0.35, 0.75, 0.35],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Left floating orb */}
      <motion.div
        className="
          absolute left-[7%] top-[30%]
          h-24 w-24 rounded-full
          border border-amber-300/20
          bg-amber-300/5
          shadow-[0_0_80px_rgba(245,158,11,0.14)]
          backdrop-blur-xl

          sm:h-32 sm:w-32
          lg:h-40 lg:w-40
        "
        animate={{
          y: [0, -24, 0],
          x: [0, 10, 0],
          rotate: [0, 12, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Right floating orb */}
      <motion.div
        className="
          absolute right-[6%] top-[22%]
          h-20 w-20 rounded-full
          border border-white/10
          bg-white/[0.03]
          shadow-[0_0_70px_rgba(255,255,255,0.08)]
          backdrop-blur-xl

          sm:h-28 sm:w-28
          lg:h-36 lg:w-36
        "
        animate={{
          y: [0, 28, 0],
          x: [0, -12, 0],
          rotate: [0, -14, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Center rotating visual */}
      <div
        className="
          absolute left-1/2 top-[19%]
          h-[250px] w-[250px]
          -translate-x-1/2

          sm:h-[340px] sm:w-[340px]
          md:top-[16%] md:h-[420px] md:w-[420px]
          lg:h-[500px] lg:w-[500px]
        "
      >
        {/* Outer ring */}
        <motion.div
          className="
            absolute inset-0 rounded-full
            border border-amber-300/20
          "
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span className="absolute left-1/2 top-[-5px] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-amber-300 shadow-[0_0_20px_rgba(252,211,77,0.9)]" />

          <span className="absolute bottom-[12%] right-[4%] h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_16px_rgba(245,158,11,0.8)]" />
        </motion.div>

        {/* Middle ring */}
        <motion.div
          className="
            absolute inset-[13%] rounded-full
            border border-white/10
            border-l-amber-400/50
            border-t-amber-300/30
          "
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Inner ring */}
        <motion.div
          className="
            absolute inset-[28%] rounded-full
            border border-amber-200/20
            bg-amber-300/[0.03]
            shadow-[inset_0_0_50px_rgba(245,158,11,0.08)]
            backdrop-blur-md
          "
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.65, 1, 0.65],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Core */}
        <motion.div
          className="
            absolute left-1/2 top-1/2
            flex h-[88px] w-[88px]
            -translate-x-1/2 -translate-y-1/2
            items-center justify-center rounded-full
            border border-amber-300/30
            bg-black/60
            shadow-[0_0_60px_rgba(245,158,11,0.2)]
            backdrop-blur-xl

            sm:h-[110px] sm:w-[110px]
            md:h-[130px] md:w-[130px]
          "
          animate={{
            boxShadow: [
              "0 0 35px rgba(245,158,11,0.12)",
              "0 0 75px rgba(245,158,11,0.3)",
              "0 0 35px rgba(245,158,11,0.12)",
            ],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span
            className="
              bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500
              bg-clip-text text-3xl font-bold tracking-tight
              text-transparent

              sm:text-4xl
              md:text-5xl
            "
          >
            ON
          </span>
        </motion.div>
      </div>

      {/* Light sweep */}
      <motion.div
        className="
          pointer-events-none absolute top-0
          h-full w-[30%]
          -skew-x-12
          bg-gradient-to-r
          from-transparent via-white/[0.025] to-transparent
          blur-2xl
        "
        initial={{
          left: "-40%",
        }}
        animate={{
          left: "120%",
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          repeatDelay: 2,
          ease: "easeInOut",
        }}
      />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black via-black/90 to-transparent" />

      {/* Hero content */}
      <div
        className="
          relative z-20 flex min-h-[100svh]
          items-end justify-center
          px-5 pb-10 pt-[460px]

          sm:px-6 sm:pb-12 sm:pt-[520px]
          md:px-8 md:pb-14 md:pt-[560px]
          lg:px-10 lg:pb-16
        "
      >
        <motion.div
          className="mx-auto w-full max-w-5xl text-center"
          initial={{
            opacity: 0,
            y: 38,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.div
            className="
              mb-5 inline-flex items-center gap-2
              rounded-full border border-amber-400/20
              bg-amber-400/[0.05]
              px-4 py-2 backdrop-blur-md
            "
            initial={{
              opacity: 0,
              scale: 0.85,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.7,
              delay: 0.25,
            }}
          >
            <motion.span
              className="h-2 w-2 rounded-full bg-amber-400"
              animate={{
                opacity: [0.35, 1, 0.35],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300 sm:text-xs">
              Build. Launch. Scale.
            </span>
          </motion.div>

          <motion.h1
            className="
              text-4xl font-bold leading-[1.04]
              tracking-tight text-white

              sm:text-5xl
              md:text-6xl
              lg:text-7xl
            "
            initial={{
              opacity: 0,
              y: 24,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.85,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Turn Your Vision Into
            <span className="block bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              A Powerful Business
            </span>
          </motion.h1>

          <motion.p
            className="
              mx-auto mt-5 max-w-3xl
              text-sm leading-6 text-gray-300

              sm:text-base sm:leading-7
              md:mt-6 md:text-lg md:leading-8
            "
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.5,
            }}
          >
            We help creators, startups and growing companies build strong
            brands, launch smarter and scale through strategy, marketing and
            technology.
          </motion.p>

          <motion.div
            className="
              mt-7 flex flex-col items-center
              justify-center gap-3

              sm:flex-row
            "
            initial={{
              opacity: 0,
              y: 18,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.75,
              delay: 0.65,
            }}
          >
            <Link
  href="/services?phase=4"
  className="group relative inline-flex items-center justify-center overflow-hidden rounded-md border border-yellow-400/50 bg-yellow-400/[0.08] px-6 py-3.5 text-sm font-semibold text-yellow-300 shadow-[0_0_25px_rgba(250,204,21,0.18)] transition duration-300 hover:border-yellow-300 hover:bg-yellow-400 hover:text-black hover:shadow-[0_0_40px_rgba(250,204,21,0.4)]"
>
  <motion.span
    aria-hidden="true"
    className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-300/25 to-transparent"
    animate={{
      x: ["-140%", "180%"],
    }}
    transition={{
      duration: 2.8,
      repeat: Infinity,
      repeatDelay: 1,
      ease: "easeInOut",
    }}
  />

  <span className="relative z-10 flex items-center gap-2">
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-70" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-400 group-hover:bg-black" />
    </span>

    Remote Team

    <ArrowRight
      size={16}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </span>
</Link>
            <Link
              href="/contact#contact-form"
              className="
                inline-flex min-h-12 w-full
                items-center justify-center
                rounded-full bg-amber-400
                px-7 py-3 text-sm font-semibold
                text-black transition duration-300

                hover:-translate-y-1
                hover:bg-amber-300
                hover:shadow-[0_14px_35px_rgba(251,191,36,0.25)]

                sm:w-auto
              "
            >
              Start Your Journey
            </Link>

            <Link
              href="/portfolio"
              className="
                inline-flex min-h-12 w-full
                items-center justify-center
                rounded-full border border-white/15
                bg-white/[0.04]
                px-7 py-3 text-sm font-semibold
                text-white backdrop-blur-md
                transition duration-300

                hover:-translate-y-1
                hover:border-amber-400/40
                hover:bg-amber-400/[0.08]
                hover:text-amber-300

                sm:w-auto
              "
            >
              View Our Work
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-400/35 to-transparent" />
    </section>
  );
}