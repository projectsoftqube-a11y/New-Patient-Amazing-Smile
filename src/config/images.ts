import type { StaticImageData } from "next/image";
import galleryCase1BeforeImg from "@/assets/images/gallery-case-1-before.jpg";
import galleryCase1AfterImg from "@/assets/images/gallery-case-1-after.jpg";
import galleryCase2BeforeImg from "@/assets/images/gallery-case-2-before.jpg";
import galleryCase2AfterImg from "@/assets/images/gallery-case-2-after.jpg";
import galleryCase3BeforeImg from "@/assets/images/gallery-case-3-before.jpg";
import galleryCase3AfterImg from "@/assets/images/gallery-case-3-after.jpg";
import aboutHeroImg from "@/assets/images/about-hero-dentist-exam.jpg";
import aboutTechnologyImg from "@/assets/images/about-technology-dental-microscope.jpg";
import galleryHeroImg from "@/assets/images/gallery-hero-smile-mirror.jpg";
import reviewsHeroImg from "@/assets/images/reviews-hero-happy-patient.jpg";
import specialsHeroImg from "@/assets/images/specials-hero-family-visit.jpg";
import doctorPortraitImg from "@/assets/images/dr-keyur-dudhat-portrait.jpg";
import homeBannerImg from "@/assets/images/home-hero-family-banner.jpg";
import homeBannerMobileImg from "@/assets/images/home-hero-family-banner-mobile.jpg";
import homeCareImg from "@/assets/images/home-welcome-team.jpg";
import homeHeroImg from "@/assets/images/home-hero-dental-consultation.jpg";
import homeTechnologyImg from "@/assets/images/home-technology-cbct-patient.jpg";

/**
 * Image registry, copied from the main Amazing Smiles site (src/content/images.ts) on 9 Dec 2026
 * without its blog covers. Every photo on the landing page is listed here with its source and licence,
 * so the record survives after the person who downloaded it moves on.
 *
 * Sourcing rules (agreed 2 Oct 2026): no AI-generated images. Generic photos come from
 * free stock (Unsplash/Pexels licence); key dental photos come from Magnific/Freepik
 * stock, downloaded only after the client approves each batch and its credit cost.
 *
 * Masters live in src/assets/images (cropped to their slot, max 2880px wide);
 * next/image serves resized AVIF/WebP from them.
 * `src: null` means a photo is chosen but not downloaded yet; the page then shows
 * a labelled placeholder in that slot.
 */

export type SiteImage = {
  src: StaticImageData | null;
  /** Optional art-directed crop for phones (portrait), served below 768px */
  srcMobile?: StaticImageData;
  alt: string;
  /** Placeholder label shown until the file exists */
  brief: string;
  /** CSS object-position for art-directed crops */
  position?: string;
  source: {
    /** "content-team": supplied inside the SEO team's content documents */
    provider: "magnific" | "unsplash" | "pexels" | "practice" | "content-team" | "chatgpt";
    id?: string;
    url?: string;
    author?: string;
    licence?: string;
    /** Credits listed on Magnific at download time */
    listedCredits?: number;
    /** Credits actually deducted (checked against the account balance) */
    creditsCharged?: number;
    downloaded?: string;
  };
};

export const images = {
  /*
   * Home hero background (client edits, 16 Oct 2026: "Put a picture of a family - no false
   * advertising of office"). The first family photo (Pexels 7551583) was rejected by the
   * client; on 5 Nov 2026 it was replaced with a ChatGPT-generated image at the user's request,
   * an exception to the no-AI rule above. The wide master is the full 1672×941 frame
   * (16:9, not upscaled) so `cover` crops safely at every hero height; the family sits on the
   * right and the plain wall on the left carries the headline. The phone master is a
   * 1024×1229 (5:6) crop of a matching portrait render.
   */
  homeBanner: {
    src: homeBannerImg,
    srcMobile: homeBannerMobileImg,
    alt: "Three generations of a smiling family sitting together by a bright window at home",
    brief: "Wide banner: smiling multi-generation family at home, clear light space on the left",
    position: "85% 35%",
    source: {
      provider: "chatgpt",
      licence: "AI-generated with ChatGPT at the user's request (exception to the no-AI rule)",
      downloaded: "2026-11-05",
    },
  },

  homeHero: {
    src: homeHeroImg,
    alt: "A dentist in blue scrubs talking with a patient in a bright, modern dental office",
    brief: "Consultation scene: dentist and patient talking, bright clinic",
    position: "50% 38%",
    source: {
      provider: "magnific",
      id: "396105675",
      url: "https://www.magnific.com/premium-photo/dental-consultation-with-patient-comfortable-clinic-room_396105675.htm",
      author: "dejansarec",
      licence: "Freepik Premium",
      listedCredits: 150,
      creditsCharged: 0,
      downloaded: "2026-10-02",
    },
  },
  /** Supplied by the client ("Welcome image.png", 2080×2320); master is a centred 4:5 crop */
  homeCare: {
    src: homeCareImg,
    alt: "A smiling dental team talking together around a table in a bright, modern office",
    brief: "Friendly dental team meeting in a bright office",
    position: "50% 40%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-02",
    },
  },
  /** Supplied by the client ("technolgoy.png", 1272×1292); bottom 1px row trimmed */
  homeTechnology: {
    src: homeTechnologyImg,
    alt: "A patient seated in a 3D cone beam CT scanner in a modern dental office",
    brief: "Patient positioned in a CBCT 3D scanner",
    position: "55% 45%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-02",
    },
  },
  /*
   * Smile gallery before/after cases from the current site's gallery, saved by the client from
   * the live site (500×260 each). Checked 16 Oct 2026: the files are served from PBHS's shared
   * asset folder (client-mu-plugins/rw-assets), not the practice's own media library, and case 1
   * changes lipstick between before and after, so they may be PBHS template photos rather than
   * Amazing Smiles patients. Source and permission to publish are still to be confirmed.
   */
  galleryCase1Before: {
    src: galleryCase1BeforeImg,
    alt: "Smile before treatment, case 1",
    brief: "Case 1 before photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-1-before_w500_h260.jpg",
      licence:
        "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase1After: {
    src: galleryCase1AfterImg,
    alt: "Smile after treatment, case 1",
    brief: "Case 1 after photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-1-after_w500_h260.jpg",
      licence:
        "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase2Before: {
    src: galleryCase2BeforeImg,
    alt: "Smile before treatment, case 2",
    brief: "Case 2 before photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-2-before_w500_h260.jpg",
      licence:
        "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase2After: {
    src: galleryCase2AfterImg,
    alt: "Smile after treatment, case 2",
    brief: "Case 2 after photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-2-after_w500_h260.jpg",
      licence:
        "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase3Before: {
    src: galleryCase3BeforeImg,
    alt: "Smile before treatment, case 3",
    brief: "Case 3 before photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-3-before_w500_h260.jpg",
      licence:
        "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase3After: {
    src: galleryCase3AfterImg,
    alt: "Smile after treatment, case 3",
    brief: "Case 3 after photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-3-after_w500_h260.jpg",
      licence:
        "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  /** Supplied by the client ("Smiling Dental Professional Portrait.png"), cropped to 4:5 */
  doctorPortrait: {
    src: doctorPortraitImg,
    alt: "Dr. Keyur Dudhat, DMD, smiling in an Amazing Smiles By Design shirt",
    brief: "Portrait of Dr. Keyur Dudhat",
    position: "50% 30%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-02",
    },
  },
  /**
   * About Us hero. Supplied by the client (downloaded file
   * "middle-eastern-male-dentist-examining-patient-dental-office.jpg", 6720×4480,
   * 16.5 MB); web master resized to 2400px wide (0.5 MB).
   */
  aboutHero: {
    src: aboutHeroImg,
    alt: "A dentist in blue scrubs examining a patient in a bright dental treatment room",
    brief: "Dentist examining a patient in a bright treatment room",
    position: "64% 45%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-05",
    },
  },
  /**
   * About Us "Technology We Use". Supplied by the client (downloaded file
   * "dentist-doctor-treating-root-canals-using-microscope-dentistry-office.jpg",
   * 2832×4256, 5.8 MB); web master resized to 1800px wide (0.7 MB).
   */
  aboutTechnology: {
    src: aboutTechnologyImg,
    alt: "A dentist looking through a dental microscope while treating a patient",
    brief: "Dentist using a dental microscope",
    position: "50% 35%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-05",
    },
  },
  /** Patient Reviews hero. Magnific premium stock; master resized from 5504×3072 to 2400px. */
  reviewsHero: {
    src: reviewsHeroImg,
    alt: "A smiling patient sitting in a bright dental treatment room",
    brief: "Happy patient smiling in a bright dental office",
    position: "62% 40%",
    source: {
      provider: "magnific",
      id: "428451913",
      url: "https://www.magnific.com/premium-photo/happy-young-hispanic-woman-green-sweater-smiling-dentist-office_428451913.htm",
      licence: "Freepik Premium",
      listedCredits: 150,
      creditsCharged: 0,
      downloaded: "2026-10-05",
    },
  },
  /** Smile Gallery hero. Magnific premium stock; master resized from 6720×4480 to 2400px. */
  galleryHero: {
    src: galleryHeroImg,
    alt: "A smiling patient checking her teeth in a hand mirror in the dental chair",
    brief: "Patient admiring her smile in a mirror",
    position: "58% 40%",
    source: {
      provider: "magnific",
      id: "357096913",
      url: "https://www.magnific.com/premium-photo/young-woman-smiling-while-looking-mirror-her-perfect-white-teeth-sitting-chair-dental_357096913.htm",
      licence: "Freepik Premium",
      listedCredits: 150,
      creditsCharged: 0,
      downloaded: "2026-10-05",
    },
  },
  /** Specials hero. Magnific premium stock; master resized from 5760×3840 to 2400px. */
  specialsHero: {
    src: specialsHeroImg,
    alt: "A smiling dentist with a young patient and his mother in a bright dental office",
    brief: "Dentist with a child patient and his mother",
    position: "50% 40%",
    source: {
      provider: "magnific",
      id: "7572292",
      url: "https://www.magnific.com/premium-photo/portrait-dentist-with-young-patient-his-mother_7572292.htm",
      licence: "Freepik Premium",
      listedCredits: 150,
      creditsCharged: 0,
      downloaded: "2026-10-05",
    },
  },
} satisfies Record<string, SiteImage>;

/** Before/after pairs shown in the smile gallery slider, in order */
/**
 * Before/after photos (the practice's own cases from its current website). Hidden on 6 Oct
 * until consent for the new site was confirmed; switched on 16 Oct 2026 because the client
 * asked for "filler pics for now" in the gallery. Still to confirm with the practice before
 * the real domain launch: that the patients' consent covers the new site. Set to false to
 * show the "photo pending" placeholders again.
 */
export const galleryConsentConfirmed = true;

const withConsent = (image: SiteImage): SiteImage =>
  galleryConsentConfirmed ? image : { ...image, src: null };

export const galleryCases = [
  {
    label: "Case 1",
    before: withConsent(images.galleryCase1Before),
    after: withConsent(images.galleryCase1After),
  },
  {
    label: "Case 2",
    before: withConsent(images.galleryCase2Before),
    after: withConsent(images.galleryCase2After),
  },
  {
    label: "Case 3",
    before: withConsent(images.galleryCase3Before),
    after: withConsent(images.galleryCase3After),
  },
];
