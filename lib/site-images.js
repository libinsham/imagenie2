/**
 * SITE IMAGES — the one file to edit to add real photos/logos to the site.
 *
 * How to use:
 *   1. Drop your image file into public/images/... (create subfolders as
 *      needed — they match the section names below).
 *   2. Set the matching value here to that path, e.g.:
 *        headOfMarketing: "/images/testimonials/head-of-marketing.jpg"
 *   3. Save. The site automatically shows your photo instead of the
 *      gradient placeholder — no other file needs to change.
 *
 * Leave a value as `null` to keep the current placeholder graphic.
 * Paths are relative to /public, always starting with a leading slash.
 */

export const siteImages = {
  // Hero slider (components/home/HeroSlider.jsx) — one photo per slide.
  // If set, the photo REPLACES that slide's CSS/SVG illustration entirely.
  // Leave null to keep showing the illustration for that slide.
  hero: {
    slide1: null,
    slide2: null,
    slide3: null,
  },

  // ============================================================
  // 🖼️ HERO ILLUSTRATION PHOTO (components/home/HeroIllustration.jsx)
  // This is DIFFERENT from `hero` above — this one sits INSIDE the
  // illustration as a backdrop photo, behind the floating "Growth
  // Overview" card / play button / stats box, instead of replacing
  // the whole illustration. Keyed by variant ("strategy" / "creative"
  // / "digital"), same 3 names used by each hero slide.
  // ============================================================
 
   heroIllustration: {
  strategy: "/images/hero/ai-png.png",
  creative: "/images/hero/creative.png",
  digital: "/images/hero/digital.png",

  },

  // Client logo strip (components/home/ClientLogos.jsx)
  // Currently rendered as text wordmarks. Add a path to show a real logo
  // image instead for that one client.
  
clientLogos: {
  logo1: "/images/clients/logo1.png",
  logo2: "/images/clients/logo2.png",
  logo3: "/images/clients/logo3.png",
  logo4: "/images/clients/logo4.png",
  logo5: "/images/clients/logo5.png",
  logo6: "/images/clients/logo6.png",
},

  // "Where Strategy Meets Creativity" photo collage (components/home/WhoWeAre.jsx)
team: {

  photoOrange: "/images/team/team-right.png",
  photoSmallTop: "/images/team/team-top-left.png",
  photoSmallLeft: "/images/team/team-top-right.png",
  photoLarge: "/images/who-we-are/aboutus.jpg",
},

  // B2B / B2C sliding-door cards (components/home/ApproachCards.jsx)
  // These are now full-bleed background photos behind a sliding dark
  // panel, not small corner graphics — see the component for how the
  // hover reveal works.
  approach: {
    b2bPhoto: "/images/approach/b2b.jpg",
    b2cPhoto: "/images/approach/b2c.jpg",
  },

  // Our Works portfolio grid (components/home/OurWorks.jsx)
  // Keys match each project's title — add/remove entries if you add/remove
  // projects in OurWorks.jsx's PROJECTS array.
  ourWorks: {
    spatialFlow: "/images/portfolio/spatial-flow.jpg",
    northlineStudio: "/images/portfolio/branding.png",
    warmhausInteriors: "/images/portfolio/interior.jpg",
    ohioJournal: "/images/portfolio/mobile-app.jpg",
    ledgerCo: "/images/portfolio/credit-card.jpg",
  },

  // B2B / B2C dedicated page hero photos (used by the pages, not the
  // homepage sliding-door cards above)
  services: {
    b2b: "/images/services/b2b.jpg",
    b2c: "/images/services/b2c.jpg",
  },

  // Works showcase slider — the standalone "WORKS" section with a play
  // button and two overlapping photos per slide (components/home/WorksShowcase.jsx)
  // Each slide has a back photo (full-bleed) and a front photo (overlapping,
  // with a dark scrim + decorative word treatment).


worksShowcase: {
  slide1: {
    photoFront: "/images/works/go-to-market.jpg",
  },
  slide2: {
    photoFront: "/images/works/creative-intelligence.jpg",
  },
  slide3: {
    photoFront: "/images/works/northline-studio.jpg",
  },
    slide4: {
    photoFront: "/images/works/showcase5.jpg",
  },
  slide5: {
    photoFront: "/images/works/showcase6.jpg",
  },
},


  // Industries hub — the photo shown in the hover/click popup for each
  // industry (components/home/IndustriesOption2.jsx)

  
  industries: {
  technology: "/images/industries/technology.jpg",
  professionalIt: "/images/industries/professional-it.jpg",
  government: "/images/industries/government.jpg",
  healthcare: "/images/industries/healthcare.jpg",
  financial: "/images/industries/financial.jpg",
  hospitality: "/images/industries/hospitality.jpg",
},


  // Testimonial avatars (components/home/Testimonials.jsx)
  // Currently shown as initials in a colored circle.
  testimonials: {
    headOfMarketing: null,
    vpSales: null,
    founder: null,
  },

  // Video/stats band right after the hero (components/home/TestimonialVideo.jsx)
  testimonialVideo: {
    posterImage: null, // still image shown behind the play button
    videoSrc: null, // replaces the placeholder MDN sample video
  },

  // About page hero (components/about/AboutHero.jsx)
  // Tentatively wired to one of your unused "Hero image" files — swap if
  // that wasn't meant for this spot.
  aboutHero: {
    photo: "/images/portfolio/Hero image 1.png",
    videoPoster: null,
    videoSrc: null,
  },

  // About page team photos (components/about/TeamSection.jsx)
  // ⚠️ The names/roles in TeamSection.jsx are PLACEHOLDER content carried
  // over from a design reference — swap them for your real team before
  // launch, along with these photos.
  aboutTeam: {
    member1: null,
    member2: null,
    member3: null,
    member4: null,
  },

  // Our Works / case-study grid (components/portfolio/CaseStudyGrid.jsx)
  caseStudies: {
    globalSaasPlatform: null,
    techConsultingFirm: null,
    regtechStartup: null,
    d2cWellnessBrand: null,
    hospitalityBrand: null,
    lifestyleRetailer: null,
  },

  // /services "What We Do" page hero photo (components/services/Hero.jsx)
  servicesHero: {
    photo: null,
      photo: "/images/services/hero-workshop.jpg",
  },

  // /b2b page hero photo (components/b2b/Hero.jsx)
  b2b: {
    heroPhoto: null,
  },

  // /b2c page hero collage + success stories (components/b2c/Hero.jsx,
  // components/b2c/SuccessStories.jsx)
  b2c: {
    heroPhotoBeauty: null,
    heroPhotoFashion: null,
    heroPhotoFood: null,
    heroPhotoConsumer: null,
    successStories: {
      openSecret: null,
      plum: null,
      sleepCompany: null,
      bewakoof: null,
    },
  },
};
