"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const contactBackgroundImage = "/images/cont1.png";

type CurrencyCode = "USD" | "GBP" | "EUR" | "CNY" | "AED";

type CurrencyOption = {
  code: CurrencyCode;
  label: string;
  locale: string;
  minimum: number;
  maximum: number;
  initialMaximum: number;
  step: number;
};

type ContactDetail = {
  title: string;
  value: string;
  href: string;
  external: boolean;
  icon: typeof Mail;
};

const currencyOptions: CurrencyOption[] = [
  {
    code: "USD",
    label: "USD ($)",
    locale: "en-US",
    minimum: 1000,
    maximum: 50000,
    initialMaximum: 5000,
    step: 500,
  },
  {
    code: "GBP",
    label: "GBP (£)",
    locale: "en-GB",
    minimum: 1000,
    maximum: 50000,
    initialMaximum: 5000,
    step: 500,
  },
  {
    code: "EUR",
    label: "EUR (€)",
    locale: "de-DE",
    minimum: 1000,
    maximum: 50000,
    initialMaximum: 5000,
    step: 500,
  },
  {
    code: "CNY",
    label: "Chinese Yuan (¥)",
    locale: "zh-CN",
    minimum: 100,
    maximum: 100000,
    initialMaximum: 10000,
    step: 100,
  },
  {
    code: "AED",
    label: "AED",
    locale: "en-AE",
    minimum: 5000,
    maximum: 200000,
    initialMaximum: 20000,
    step: 1000,
  },
];

const contactDetails: ContactDetail[] = [
  {
    title: "Email us",
    value: "management@oncorporations.us",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=management@oncorporations.us",
    external: true,
    icon: Mail,
  },
  {
    title: "Call us",
    value: "+1 (213) 444-4556",
    href: "tel:+12134444556",
    external: false,
    icon: Phone,
  },
  {
    title: "Visit us",
    value: "Los Angeles, CA",
    href: "#contact-form",
    external: false,
    icon: MapPin,
  },
];

const faqs = [
  {
    question: "What services does your company provide?",
    answer:
      "We provide business strategy, branding, digital marketing, web development, market research, and growth consulting.",
  },
  {
    question: "How long does a project normally take?",
    answer:
      "Project duration depends on its scope. Smaller projects may take two to four weeks, while larger projects may require several months.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Yes. We work with startups, growing companies, creators, and established businesses.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Yes. We can improve the design, responsiveness, performance, user experience, and overall brand presentation.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We can collaborate remotely with clients from anywhere in the world.",
  },
  {
    question: "How can we start a project?",
    answer:
      "Complete the contact form with your requirements. We will review your message and contact you to discuss the next steps.",
  },
];

export default function Contact() {
  const defaultCurrency = currencyOptions[0];

  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const [currency, setCurrency] = useState<CurrencyCode>(
    defaultCurrency.code
  );

  const [minimumBudget, setMinimumBudget] = useState(
    defaultCurrency.minimum
  );

  const [maximumBudget, setMaximumBudget] = useState(
    defaultCurrency.initialMaximum
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error" | "";
    message: string;
  }>({
    type: "",
    message: "",
  });

  function getSelectedCurrency() {
    return (
      currencyOptions.find((option) => option.code === currency) ??
      currencyOptions[0]
    );
  }

  function formatBudget(value: number) {
    const selectedCurrency = getSelectedCurrency();

    return new Intl.NumberFormat(selectedCurrency.locale, {
      style: "currency",
      currency: selectedCurrency.code,
      maximumFractionDigits: 0,
    }).format(value);
  }

  function handleCurrencyChange(newCurrency: CurrencyCode) {
    const selectedCurrency =
      currencyOptions.find((option) => option.code === newCurrency) ??
      currencyOptions[0];

    setCurrency(newCurrency);
    setMinimumBudget(selectedCurrency.minimum);
    setMaximumBudget(selectedCurrency.initialMaximum);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formElement = event.currentTarget;

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";

    setIsSubmitting(true);

    setFormStatus({
      type: "",
      message: "",
    });

    if (!accessKey) {
      setFormStatus({
        type: "error",
        message:
          "The contact form is not configured yet. Please add the Web3Forms access key.",
      });

      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(formElement);

    formData.append("access_key", accessKey);

    formData.append(
      "subject",
      "New website enquiry from ON CORPORATIONS"
    );

    formData.append("from_name", "ON CORPORATIONS Website");

    formData.set("budget_currency", currency);

    formData.set(
      "budget_range",
      `${formatBudget(minimumBudget)} - ${formatBudget(maximumBudget)}`
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Your message could not be sent."
        );
      }

      setFormStatus({
        type: "success",
        message:
          "Thank you. Your message has been sent successfully. We will contact you shortly.",
      });

      formElement.reset();

      const initialCurrency = currencyOptions[0];

      setCurrency(initialCurrency.code);
      setMinimumBudget(initialCurrency.minimum);
      setMaximumBudget(initialCurrency.initialMaximum);
    } catch (error) {
      setFormStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#111111] text-white">
      {/* Contact Banner */}
      <section className="relative overflow-hidden border-b border-white/10 pb-24 pt-36">
        <Image
          src={contactBackgroundImage}
          alt="Contact page background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center lg:px-10">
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
            className="text-4xl font-black uppercase tracking-[0.1em] text-white sm:text-5xl md:text-7xl md:tracking-[0.15em]"
          >
            Contact Us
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
              delay: 0.15,
            }}
            className="mx-auto mt-6 max-w-2xl text-base text-gray-300 sm:text-lg"
          >
            Let&apos;s build something
            <span className="text-yellow-400"> meaningful.</span>
          </motion.p>

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base"
          >
            Tell us about your business, challenges, and goals. Our team will
            help you find the right strategy and digital solution.
          </motion.p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="border-b border-white/10 py-12">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 md:grid-cols-3 lg:px-10">
          {contactDetails.map((detail, index) => {
            const Icon = detail.icon;

            return (
              <motion.a
                key={detail.title}
                href={detail.href}
                target={detail.external ? "_blank" : undefined}
                rel={
                  detail.external
                    ? "noopener noreferrer"
                    : undefined
                }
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
                  delay: index * 0.1,
                }}
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-yellow-400/40 hover:bg-white/[0.06]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-yellow-400 text-black transition-transform duration-300 group-hover:scale-105">
                  <Icon size={20} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    {detail.title}
                  </p>

                  <p className="mt-1 break-all text-sm font-medium text-white/85 transition-colors duration-300 group-hover:text-yellow-400 sm:break-normal">
                    {detail.value}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </section>

      {/* Contact Form */}
      <section
        id="contact-form"
        className="scroll-mt-24 py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <motion.div
            initial={{
              opacity: 0,
              x: -35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            <p className="font-semibold uppercase tracking-[0.3em] text-yellow-400">
              Start a conversation
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Tell us about your
              <br />
              next big idea.
            </h2>

            <p className="mt-6 max-w-md leading-7 text-white/55">
              Complete the form and include as much information as possible.
              This helps us understand your goals before we contact you.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <Clock3
                  className="mt-1 shrink-0 text-yellow-400"
                  size={21}
                />

                <div>
                  <h3 className="font-semibold">Response time</h3>

                  <p className="mt-1 text-sm text-white/50">
                    We normally respond within one business day.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin
                  className="mt-1 shrink-0 text-yellow-400"
                  size={21}
                />

                <div>
                  <h3 className="font-semibold">
                    Working remotely
                  </h3>

                  <p className="mt-1 text-sm text-white/50">
                    Available for local and international projects.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{
              opacity: 0,
              x: 35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#171717] p-5 shadow-2xl sm:p-6 md:p-9"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Full name"
                name="name"
                placeholder="Your name"
              />

              <Input
                label="Email address"
                name="email"
                type="email"
                placeholder="you@example.com"
              />

              <Input
                label="Company"
                name="company"
                placeholder="Company name"
              />

              <Input
                label="Phone number"
                name="phone"
                type="tel"
                placeholder="+1 (213) 444-4556"
              />
            </div>

            {/* Service Required */}
            <label className="mt-5 block">
              <span className="mb-2 block text-sm text-white/65">
                Service required
              </span>

              <select
                name="service"
                defaultValue=""
                required
                className="w-full rounded-lg border border-white/10 bg-[#101010] px-4 py-3.5 text-sm text-white outline-none transition focus:border-yellow-400"
              >
                <option value="" disabled>
                  Select a service
                </option>

                <option value="Business Strategy">
                  Business Strategy
                </option>

                <option value="Product Manufacturing">
                  Product Manufacturing
                </option>

                <option value="Web Development">
                  Web Development
                </option>

                <option value="App Development">
                  App Development
                </option>

                <option value="Software Development">
                  Software Development
                </option>

                <option value="Brand Identity">
                  Brand Identity
                </option>

                <option value="Digital Marketing">
                  Digital Marketing
                </option>

                <option value="Business Consulting">
                  Business Consulting
                </option>

                <option value="Remote Team">
                  Remote Team
                </option>

                <option value="Other">Other</option>
              </select>
            </label>

            {/* Budget Range */}
            <BudgetRange
              currency={currency}
              minimumBudget={minimumBudget}
              maximumBudget={maximumBudget}
              onCurrencyChange={handleCurrencyChange}
              onMinimumBudgetChange={setMinimumBudget}
              onMaximumBudgetChange={setMaximumBudget}
            />

            {/* Message */}
            <label className="mt-5 block">
              <span className="mb-2 block text-sm text-white/65">
                Your message
              </span>

              <textarea
                name="message"
                required
                rows={6}
                placeholder="Tell us about your project, goals, timeline, and requirements..."
                className="w-full resize-none rounded-lg border border-white/10 bg-[#101010] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-yellow-400"
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-yellow-400 px-7 py-3.5 font-semibold text-black transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                  Sending...
                </>
              ) : (
                <>
                  Send message
                  <Send size={17} />
                </>
              )}
            </button>

            <AnimatePresence mode="wait">
              {formStatus.message && (
                <motion.p
                  key={`${formStatus.type}-${formStatus.message}`}
                  initial={{
                    opacity: 0,
                    y: 8,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -8,
                  }}
                  role={
                    formStatus.type === "error"
                      ? "alert"
                      : "status"
                  }
                  aria-live="polite"
                  className={`mt-4 rounded-lg border px-4 py-3 text-sm leading-6 ${
                    formStatus.type === "success"
                      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                      : "border-red-400/20 bg-red-400/10 text-red-300"
                  }`}
                >
                  {formStatus.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </section>

      {/* FAQ Banner */}
      <section className="relative overflow-hidden border-y border-white/10 py-16">
        <Image
          src={contactBackgroundImage}
          alt="Frequently asked questions background"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <h3 className="text-3xl font-black text-white sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
            Still have a question? Contact our team at{" "}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=management@oncorporations.us"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 transition hover:text-yellow-300"
            >
              management@oncorporations.us
            </a>
            .
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-x-10 px-6 md:grid-cols-2 lg:px-10">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;

            return (
              <div
                key={faq.question}
                className="border-b border-white/10"
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveFaq(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 py-6 text-left"
                >
                  <span className="font-medium text-white/85">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-yellow-400 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm leading-7 text-white/50">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

type BudgetRangeProps = {
  currency: CurrencyCode;
  minimumBudget: number;
  maximumBudget: number;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onMinimumBudgetChange: (value: number) => void;
  onMaximumBudgetChange: (value: number) => void;
};

function BudgetRange({
  currency,
  minimumBudget,
  maximumBudget,
  onCurrencyChange,
  onMinimumBudgetChange,
  onMaximumBudgetChange,
}: BudgetRangeProps) {
  const selectedCurrency =
    currencyOptions.find((option) => option.code === currency) ??
    currencyOptions[0];

  const {
    minimum,
    maximum,
    step,
    locale,
  } = selectedCurrency;

  const minimumPosition =
    ((minimumBudget - minimum) / (maximum - minimum)) * 100;

  const maximumPosition =
    ((maximumBudget - minimum) / (maximum - minimum)) * 100;

  function formatBudget(value: number) {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  }

  function handleMinimumChange(value: number) {
    const safeValue = Math.min(
      value,
      maximumBudget - step
    );

    onMinimumBudgetChange(safeValue);
  }

  function handleMaximumChange(value: number) {
    const safeValue = Math.max(
      value,
      minimumBudget + step
    );

    onMaximumBudgetChange(safeValue);
  }

  return (
    <div className="mt-5 rounded-xl border border-white/10 bg-[#1c1c1c] p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-sm font-medium text-white">
            Your Budget
          </h3>

          <p className="mt-2 text-xs text-white/50">
            Slide to indicate your preferred budget range
          </p>
        </div>

        <label>
          <span className="sr-only">
            Select currency
          </span>

          <select
            value={currency}
            onChange={(event) =>
              onCurrencyChange(
                event.target.value as CurrencyCode
              )
            }
            className="w-full rounded-lg border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none transition focus:border-yellow-400 sm:w-[145px]"
          >
            {currencyOptions.map((option) => (
              <option
                key={option.code}
                value={option.code}
              >
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <input
        type="hidden"
        name="currency"
        value={currency}
      />

      <input
        type="hidden"
        name="minimumBudget"
        value={minimumBudget}
      />

      <input
        type="hidden"
        name="maximumBudget"
        value={maximumBudget}
      />

      <div className="mt-8 px-1 sm:px-3">
        <div className="relative h-7">
          <div className="absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 rounded-full bg-white/15" />

          <div
            className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-yellow-400"
            style={{
              left: `${minimumPosition}%`,
              width: `${maximumPosition - minimumPosition}%`,
            }}
          />

          <input
            type="range"
            min={minimum}
            max={maximum}
            step={step}
            value={minimumBudget}
            onChange={(event) =>
              handleMinimumChange(
                Number(event.target.value)
              )
            }
            aria-label="Minimum budget"
            className="budget-range budget-range-min absolute inset-0 h-7 w-full"
          />

          <input
            type="range"
            min={minimum}
            max={maximum}
            step={step}
            value={maximumBudget}
            onChange={(event) =>
              handleMaximumChange(
                Number(event.target.value)
              )
            }
            aria-label="Maximum budget"
            className="budget-range budget-range-max absolute inset-0 h-7 w-full"
          />
        </div>

        <div className="relative mt-1 h-10 text-[11px] text-white/75 sm:text-xs">
          <span
            className="absolute top-0 whitespace-nowrap"
            style={{
              left: `${minimumPosition}%`,
              transform:
                minimumPosition < 8
                  ? "translateX(0)"
                  : "translateX(-50%)",
            }}
          >
            {formatBudget(minimumBudget)}
          </span>

          <span
            className="absolute top-0 whitespace-nowrap"
            style={{
              left: `${maximumPosition}%`,
              transform:
                maximumPosition > 92
                  ? "translateX(-100%)"
                  : "translateX(-50%)",
            }}
          >
            {formatBudget(maximumBudget)}
          </span>
        </div>
      </div>

      <div className="mt-1 flex flex-col gap-2 rounded-lg border border-white/5 bg-black/20 p-3 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <span>
          Minimum:{" "}
          <strong className="font-medium text-white/80">
            {formatBudget(minimumBudget)}
          </strong>
        </span>

        <span>
          Maximum:{" "}
          <strong className="font-medium text-white/80">
            {formatBudget(maximumBudget)}
          </strong>
        </span>
      </div>

      <style jsx>{`
        .budget-range {
          appearance: none;
          -webkit-appearance: none;
          background: transparent;
          pointer-events: none;
          outline: none;
        }

        .budget-range-min {
          z-index: 30;
        }

        .budget-range-max {
          z-index: 40;
        }

        .budget-range::-webkit-slider-runnable-track {
          height: 3px;
          background: transparent;
          border: none;
        }

        .budget-range::-webkit-slider-thumb {
          width: 19px;
          height: 19px;
          margin-top: -8px;
          appearance: none;
          -webkit-appearance: none;
          border: 5px solid #737373;
          border-radius: 9999px;
          background: #facc15;
          cursor: pointer;
          pointer-events: auto;
          transition:
            transform 180ms ease,
            border-color 180ms ease;
        }

        .budget-range::-webkit-slider-thumb:hover {
          transform: scale(1.12);
          border-color: #a3a3a3;
        }

        .budget-range::-webkit-slider-thumb:active {
          transform: scale(1.18);
        }

        .budget-range::-moz-range-track {
          height: 3px;
          background: transparent;
          border: none;
        }

        .budget-range::-moz-range-progress {
          background: transparent;
        }

        .budget-range::-moz-range-thumb {
          width: 10px;
          height: 10px;
          border: 5px solid #737373;
          border-radius: 9999px;
          background: #facc15;
          cursor: pointer;
          pointer-events: auto;
          transition:
            transform 180ms ease,
            border-color 180ms ease;
        }

        .budget-range::-moz-range-thumb:hover {
          transform: scale(1.12);
          border-color: #a3a3a3;
        }

        .budget-range::-moz-range-thumb:active {
          transform: scale(1.18);
        }

        .budget-range:focus-visible::-webkit-slider-thumb {
          box-shadow:
            0 0 0 4px rgba(250, 204, 21, 0.2);
        }

        .budget-range:focus-visible::-moz-range-thumb {
          box-shadow:
            0 0 0 4px rgba(250, 204, 21, 0.2);
        }
      `}</style>
    </div>
  );
}

type InputProps = {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
};

function Input({
  label,
  name,
  placeholder,
  type = "text",
}: InputProps) {
  return (
    <label>
      <span className="mb-2 block text-sm text-white/65">
        {label}
      </span>

      <input
        type={type}
        name={name}
        required={
          name === "name" || name === "email"
        }
        placeholder={placeholder}
        className="w-full rounded-lg border border-white/10 bg-[#101010] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-yellow-400"
      />
    </label>
  );
}