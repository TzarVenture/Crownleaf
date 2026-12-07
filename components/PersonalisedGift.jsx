"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import EnquiryLink from "@/components/EnquiryLink";
import { whatsappLink } from "@/lib/site";

// Samples shown on the tumbler. Add a sample here and a switcher appears. Photos live in public/images/personalise/.
const SAMPLES = [{ person: "Priya Sharma", photo: "/images/personalise/receiver-priya.webp" }];

const STEPS = [
  { title: "Your brand", text: "Your logo, engraved at the top." },
  { title: "Their photo", text: "A portrait of the receiver, printed on the body." },
  { title: "Their name", text: "The name beneath it, engraved in clean capitals." },
];

const STEP_MS = 1500; // time between the three steps
const TYPE_MS = 80; // time per typed letter
const EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";
const LAST_STEP = 3; // 1 brand, 2 photo, 3 name


// True when the visitor asks for less motion
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_QUERY).matches, () => false);

/**
 * PersonalisedGift ("Personalised gifting")
 *
 * Shows that CrownLeaf personalises a gift: the real tumbler photo with, one after another, the brand
 * wordmark (top), the receiver's photo (middle) and the receiver's name (below), each drawn in with a
 * fine engraving line. The tumbler is the untouched product photo; only the layers on its body are animated, so the product is never distorted.
 * With reduced motion the finished scene is shown straight away.
 */
export default function PersonalisedGift() {
  const reduced = usePrefersReducedMotion();
  const [sampleIndex, setSampleIndex] = useState(0);
  const [step, setStep] = useState(0); // 0 plain, 1 brand, 2 photo, 3 name, 4 gift
  const [typed, setTyped] = useState(0); // letters of the name shown
  const timers = useRef([]);
  const stageRef = useRef(null);
  const sample = SAMPLES[sampleIndex];

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    timers.current = [];
  }, []);

  const run = useCallback(
    (name) => {
      clearTimers();
      setStep(0);
      setTyped(0);
      timers.current.push(setTimeout(() => setStep(1), 500));
      timers.current.push(setTimeout(() => setStep(2), 500 + STEP_MS));
      timers.current.push(
        setTimeout(() => {
          setStep(3);
          let n = 0;
          const id = setInterval(() => {
            n += 1;
            setTyped(n);
            if (n >= name.length) clearInterval(id);
          }, TYPE_MS);
          timers.current.push(id);
        }, 500 + STEP_MS * 2)
      );
    },
    [clearTimers]
  );

  // Play once, the first time the tumbler is on screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el || reduced || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run(SAMPLES[0].person);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, run]);

  useEffect(() => clearTimers, [clearTimers]);

  const chooseSample = (index) => {
    setSampleIndex(index);
    if (!reduced) run(SAMPLES[index].person);
  };

  const shown = reduced ? LAST_STEP : step;
  const shownName = reduced ? sample.person : sample.person.slice(0, typed);
  const typing = !reduced && step === 3 && typed < sample.person.length;
  const clip = (on, hidden) => ({ transition: reduced ? "none" : `clip-path 1100ms ${EASE}`, clipPath: on ? "inset(0 0 0 0)" : hidden });

  return (
    <section aria-label="Personalised gifting" className="py-10 sm:py-12 lg:py-14 bg-white">
      {/*
        Phone: heading and steps on the left, tumbler on the right, then intro and buttons full width.
        Desktop: text left, tumbler centre, steps right (rows 1 and 5 are spacers that centre the left text).
      */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 sm:gap-x-8 gap-y-6 lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-[1fr_auto_auto_auto_1fr] lg:gap-x-14 lg:gap-y-0">
        {/* Heading */}
        <div className="col-start-1 row-start-1 self-end lg:row-start-2">
          <SectionHeading eyebrow="Personalised Gifting" title="Their name, their photo, your brand" className="mb-0" />
        </div>

        {/* Intro */}
        <Reveal className="col-span-2 row-start-3 lg:col-span-1 lg:col-start-1 lg:row-start-3 lg:mt-3">
          <p className="max-w-xl text-sm sm:text-[15px] leading-relaxed text-crown-ink/75">
            Each tumbler is made to order for one person. Share your logo and the receiver&apos;s details, and we do the rest.
          </p>
        </Reveal>

        {/* The tumbler: just the real photo, with the brand, photo and name placed on its straight body */}
        <Reveal className="col-start-2 row-span-2 row-start-1 self-center lg:col-start-2 lg:row-span-5 lg:row-start-1">
          <div ref={stageRef} className="relative mx-auto w-[150px] sm:w-[200px] lg:w-[230px] [container-type:inline-size]">
            <Image
              src="/images/personalise/tumbler.webp"
              alt="Black insulated tumbler personalised with the Crownleaf wordmark, a portrait photo and a name"
              width={600}
              height={1137}
              unoptimized
              className="block w-full h-auto"
            />

            {/* 1. Brand: the wordmark under the champagne band */}
            <div aria-hidden="true" className="absolute left-[14.7%] top-[27%] w-[40%]">
              <div className="relative">
                <Image src="/images/personalise/wordmark-silver.png" alt="" width={520} height={94} unoptimized className="block w-full h-auto" style={clip(shown >= 1, "inset(0 100% 0 0)")} />
                {!reduced && step === 1 && <span key="b" className="pg-sweep-x absolute inset-y-[-12%] w-px bg-white opacity-0" />}
              </div>
            </div>

            {/* 2. Photo: the receiver, in the middle of the body */}
            <div aria-hidden="true" className="absolute left-[15.7%] top-[33.5%] w-[38%] aspect-square">
              <Image
                src={sample.photo}
                alt=""
                fill
                sizes="120px"
                unoptimized
                className="object-cover border border-white/45"
                style={clip(shown >= 2, "inset(0 0 100% 0)")}
              />
              {!reduced && step === 2 && <span key="p" className="pg-sweep-y absolute inset-x-[-4%] h-px bg-white opacity-0" />}
            </div>

            {/* 3. Name: below the photo, typed left to right */}
            <div aria-hidden="true" className="absolute left-[9.7%] top-[55.5%] w-[50%] text-center">
              <span className="relative inline-block whitespace-nowrap text-[4.4cqw] leading-[5.4cqw] font-semibold uppercase tracking-[0.12em]">
                <span className="invisible">{sample.person}</span>
                <span className="absolute left-0 top-0 text-white/85">{shownName}</span>
                {typing && <span className="absolute top-[8%] bottom-[8%] w-px bg-white" style={{ left: `${(shownName.length / sample.person.length) * 100}%` }} />}
              </span>
            </div>
          </div>
          <p className="sr-only">
            Sample: {sample.person}, with the Crownleaf wordmark above their photo and their name below it.
          </p>
        </Reveal>

        {/* The three steps, which light up as the tumbler is personalised */}
        <div className="col-start-1 row-start-2 self-start lg:col-start-3 lg:row-span-5 lg:row-start-1 lg:self-center">
          <Reveal as="ol" className="border-t border-crown-sand">
            {STEPS.map((item, i) => {
              const done = shown >= i + 1;
              return (
                <li key={item.title} className="flex gap-3 sm:gap-5 py-3 sm:py-4 border-b border-crown-sand">
                  <span className={`text-lg sm:text-2xl font-bold leading-none tabular-nums transition-colors duration-300 ${done ? "text-crown-gold-hover" : "text-crown-green/30"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className={`transition-opacity duration-300 ${done ? "opacity-100" : "opacity-55"}`}>
                    <h3 className="text-sm sm:text-base font-semibold text-crown-green">{item.title}</h3>
                    <p className="mt-1 hidden sm:block text-xs sm:text-[13px] text-crown-ink/70 leading-relaxed">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </Reveal>

          {SAMPLES.length > 1 && (
            <div role="group" aria-label="Sample receivers" className="mt-5 flex flex-wrap gap-2">
              {SAMPLES.map((item, i) => (
                <button
                  key={item.person}
                  type="button"
                  aria-pressed={i === sampleIndex}
                  onClick={() => chooseSample(i)}
                  className={`px-4 py-2.5 rounded-control text-xs font-semibold border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold ${
                    i === sampleIndex ? "bg-crown-green text-white border-crown-green" : "bg-white text-crown-ink border-crown-line"
                  }`}
                >
                  {item.person}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* The buttons */}
        <Reveal className="col-span-2 row-start-4 lg:col-span-1 lg:col-start-1 lg:mt-6">
          <div className="flex flex-col items-start gap-4">
            <EnquiryLink className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-control bg-crown-green hover:bg-crown-green-dark text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2">
              <span>Request Bulk Pricing</span>
              <span aria-hidden="true">→</span>
            </EnquiryLink>
            <a
              href={whatsappLink("Hi Crownleaf, I would like personalised tumblers (brand, photo and name) for my team.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-crown-green/40 pt-3.5 sm:pt-0 pb-1 text-xs font-bold uppercase tracking-[0.16em] text-crown-green hover:text-crown-gold-hover hover:border-crown-gold-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
            >
              <span>Talk to us on WhatsApp</span>
            </a>
          </div>
          <p className="mt-4 hidden sm:block text-xs text-crown-ink/60">Made to order, one gift per person. Minimum quantities apply.</p>
        </Reveal>
      </div>
    </section>
  );
}
