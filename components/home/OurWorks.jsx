"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "Spatial Flow",
    imageKey: "spatialFlow",
    category: "Branding",
    description:
      "Premium branding and identity system crafted for modern businesses.",
    layout: "hero",
  },

  {
    id: 2,
    title: "Northline Studio",
    imageKey: "northlineStudio",
    category: "Apps",
    description:
      "Beautiful product experience focused on usability and clarity.",
    layout: "left",
  },

  {
    id: 3,
    title: "Warmhaus Interiors",
    imageKey: "warmhausInteriors",
    category: "Creative",
    description:
      "Luxury campaign visuals with modern storytelling.",
    layout: "left",
  },

  {
    id: 4,
    title: "Ohio Journal",
    imageKey: "ohioJournal",
    category: "Identity",
    description:
      "Editorial identity and premium print design.",
    layout: "bottom",
  },

  {
    id: 5,
    title: "Ledger & Co.",
    imageKey: "ledgerCo",
    category: "Mockup",
    description:
      "Corporate branding presentation and stationery.",
    layout: "bottom",
  },

  {
    id: 6,
    title: "Creative Intelligence",
    imageKey: "creativeIntelligence",
    category: "Branding",
    description:
      "Creative direction and digital-first campaign assets.",
    layout: "bottom",
  },
];

const FILTERS = [
  "All",
  "Apps",
  "Branding",
  "Creative",
  "Identity",
  "Mockup",
];

export default function OurWorks() {

  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter(
          (item) => item.category === active
        );

  const hero = filtered.find(
    (item) => item.layout === "hero"
  );

  const leftCards = filtered.filter(
    (item) => item.layout === "left"
  );

  const bottomCards = filtered.filter(
    (item) => item.layout === "bottom"
  );

  return (
    <section
      id="our-works"
      className="relative py-28 bg-[#faf8f6]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center"
        >

          <span className="text-orange uppercase tracking-[0.25em] font-semibold text-sm">
            Portfolio
          </span>

          <h2 className="mt-5 font-display text-5xl md:text-6xl font-bold text-black">
            Our Works
          </h2>

          <p className="max-w-2xl mx-auto mt-6 text-stone-500 leading-8">
            We design premium brand experiences, websites,
            campaigns and digital products that help businesses
            grow with confidence.
          </p>

        </motion.div>

        {/* Filter */}

        <div className="flex flex-wrap justify-center gap-4 mt-14 mb-16">

          {FILTERS.map((filter) => (

            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`px-6 py-3 rounded-full transition-all duration-300 text-sm font-medium
              ${
                active === filter
                  ? "bg-orange text-white shadow-lg"
                  : "bg-white border border-stone-200 hover:border-orange hover:text-orange"
              }`}
            >
              {filter}
            </button>

          ))}

        </div>

                {/* ===========================
            Portfolio Grid
        ============================ */}

        <AnimatePresence mode="wait">

          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >

            {/* Top Layout */}

            <div className="grid lg:grid-cols-12 gap-6">

              {/* Left Cards */}

              <div className="lg:col-span-4 space-y-6">

                {leftCards.map((project, index) => (

                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: .6,
                      delay: index * .15
                    }}
                    className="group relative overflow-hidden rounded-[28px] h-[280px] cursor-pointer bg-black"
                  >

                    <ImageOrFallback
                      src={siteImages.ourWorks[project.imageKey]}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Overlay */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-90" />

                    {/* Content */}

                    <div className="absolute inset-0 flex flex-col justify-end p-8">

                      <span className="text-orange text-xs uppercase tracking-[0.25em]">
                        {project.category}
                      </span>

                      <h3 className="text-white text-2xl font-bold mt-2">
                        {project.title}
                      </h3>

                      <p className="text-white/70 text-sm leading-7 mt-3">
                        {project.description}
                      </p>

                      <div className="mt-6 flex items-center gap-2 text-orange font-semibold">

                        OUR WORKS

                        <ArrowUpRight
                          size={18}
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />

                      </div>

                    </div>

                  </motion.div>

                ))}

              </div>

              {/* Featured Hero */}

              <div className="lg:col-span-8">

                {hero && (

                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .7 }}
                    className="group relative overflow-hidden rounded-[32px] h-[586px] cursor-pointer bg-black"
                  >

                    <ImageOrFallback
                      src={siteImages.ourWorks[hero.imageKey]}
                      alt={hero.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Hero overlay */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                    {/* Hero content */}

                    <div className="absolute left-10 bottom-10 max-w-xl">

                      <span className="text-orange uppercase tracking-[0.25em] text-sm">
                        {hero.category}
                      </span>

                      <h2 className="text-white text-5xl font-bold mt-4">
                        {hero.title}
                      </h2>

                      <p className="text-white/80 leading-8 mt-5">
                        {hero.description}
                      </p>

                      <div className="mt-8 inline-flex items-center gap-3 bg-white text-black rounded-full px-7 py-4 font-semibold group-hover:bg-orange group-hover:text-white transition-all duration-300">

                        View Project

                        <ArrowUpRight size={20} />

                      </div>

                    </div>

                  </motion.div>

                )}

              </div>

            </div>

                        {/* ===========================
                Bottom Cards
            ============================ */}

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">

              {bottomCards.map((project, index) => (

                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: .6,
                    delay: index * .12
                  }}
                  className="group relative overflow-hidden rounded-[30px] h-[360px] bg-black cursor-pointer"
                >

                  <ImageOrFallback
                    src={siteImages.ourWorks[project.imageKey]}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Dark Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                  {/* Animated Content */}

                  <motion.div
                    initial={false}
                    className="absolute inset-0 flex flex-col justify-end p-8"
                  >

                    <motion.span
                      className="text-orange uppercase tracking-[0.22em] text-xs"
                      initial={{ opacity: .8 }}
                      whileHover={{ y: -3 }}
                    >
                      {project.category}
                    </motion.span>

                    <motion.h3
                      className="text-white text-3xl font-bold mt-3"
                      whileHover={{ y: -5 }}
                    >
                      {project.title}
                    </motion.h3>

                    <motion.p
                      className="text-white/75 text-sm leading-7 mt-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                    >
                      {project.description}
                    </motion.p>

                    <motion.div
                      className="mt-8 inline-flex items-center gap-3 text-orange font-semibold"
                      whileHover={{ x: 6 }}
                    >
                      OUR WORKS

                      <ArrowUpRight
                        size={18}
                        className="transition-transform duration-300 group-hover:rotate-45"
                      />
                    </motion.div>

                  </motion.div>

                </motion.div>

              ))}

            </div>

          </motion.div>

        </AnimatePresence>

                {/* ===========================
            Section Footer
        ============================ */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 text-center"
        >

         

          

          <p className="max-w-2xl mx-auto mt-8 text-stone-500 leading-8">

            From branding to digital platforms, every project is crafted
            with strategy, creativity and technology to deliver measurable
            business impact.

          </p>

          <motion.button
            whileHover={{
              scale: 1.05,
              y: -4
            }}
            whileTap={{
              scale: .95
            }}
            className="mt-10 inline-flex items-center gap-3 bg-orange text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-orange/30 transition-all duration-300"
          >

            View All Projects

            <ArrowUpRight size={20} />

          </motion.button>

        </motion.div>

      </div>

    </section>

  );

}