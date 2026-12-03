/**
 * Self-hosted photography registry.
 * Sources: Unsplash and Pexels free stock (downloaded and optimized to WebP,
 * served from this domain only, no hotlinking). Alt texts describe the photo.
 */

export interface SitePhoto {
  src: string;
  alt: string;
}

export const photos = {
  heroRiyadh: {
    src: "/images/hero-riyadh.webp",
    alt: "أفق مدينة الرياض وفيه برج المملكة وبرج الفيصلية",
  },
  siteFoundation: {
    src: "/images/site-foundation.webp",
    alt: "مهندسون يشرفون على أعمال الأساسات وحديد التسليح في موقع إنشاء",
  },
  siteRebar: {
    src: "/images/site-rebar.webp",
    alt: "عمال يجهزون حديد التسليح في موقع إنشاء",
  },
  siteCranes: {
    src: "/images/site-cranes.webp",
    alt: "أبراج قيد الإنشاء ورافعات برجية في موقع بناء",
  },
  drafting: {
    src: "/images/drafting.webp",
    alt: "مهندس يرسم مخططاً معمارياً على الورق بمسطرة وقلم",
  },
  signing: {
    src: "/images/signing.webp",
    alt: "يد توقع على مستند رسمي بقلم حبر",
  },
  hamedPortrait: {
    src: "/images/hamed-mohamed.webp",
    alt: "حامد محمد، مبرمج ومصمم هذا الموقع، في حفل تخرجه في هندسة الحاسوب",
  },
  towersDark: {
    src: "/images/towers-dark.webp",
    alt: "أبراج مكتبية زجاجية داكنة من زاوية منخفضة",
  },
  towersAmber: {
    src: "/images/towers-amber.webp",
    alt: "واجهات برجين زجاجيين بلون ذهبي من الأسفل",
  },
  villaDay: {
    src: "/images/villa-day.webp",
    alt: "واجهة منزل حديث بواجهات بيضاء وبنية وحديقة أمامية",
  },
  villaDusk: {
    src: "/images/villa-dusk.webp",
    alt: "منزل حديث مضاء وقت الغروب مع حديقة وشجرة كبيرة",
  },
  villaPool: {
    src: "/images/villa-pool.webp",
    alt: "فيلا حديثة مع مسبح خارجي",
  },
  engineersPlans: {
    src: "/images/engineers-plans.webp",
    alt: "مهندسان بخوذتي سلامة يراجعان مخططاً ورقياً داخل مبنى قيد التنفيذ",
  },
  excavatorDesert: {
    src: "/images/excavator-desert.webp",
    alt: "حفارة تعمل على أرض رملية مفتوحة تحت سماء صافية",
  },
  compoundAerial: {
    src: "/images/compound-aerial.webp",
    alt: "تصوير جوي لحي سكني بفلل وشوارع منظمة ومسطحات خضراء",
  },
  facadeGlass: {
    src: "/images/facade-glass.webp",
    alt: "مبنى مكاتب بواجهة زجاجية زرقاء من زاوية منخفضة",
  },
} satisfies Record<string, SitePhoto>;

/** One lead photo per service category (cards, index). */
export const categoryPhoto: Record<string, SitePhoto> = {
  building_licenses: photos.siteCranes,
  modifications: photos.towersDark,
  occupancy: photos.villaDusk,
  surveying: photos.excavatorDesert,
  deeds: photos.signing,
  civil_defense: photos.engineersPlans,
};

/** Lead photo per service page: deliberately varied across the 12 pages. */
export const serviceLeadPhoto: Record<string, SitePhoto> = {
  "building-license": photos.siteCranes,
  "land-fencing-license": photos.siteRebar,
  "renew-building-license": photos.towersDark,
  "modify-building-license": photos.towersAmber,
  "occupancy-certificate": photos.villaDusk,
  "residential-to-commercial": photos.facadeGlass,
  "correct-building-status": photos.siteFoundation,
  "cadastral-report": photos.compoundAerial,
  "land-surveying": photos.excavatorDesert,
  "survey-benchmarks": photos.siteFoundation,
  "deed-update": photos.signing,
  "civil-defense-services": photos.engineersPlans,
};

/** Three-photo gallery per category, mixed with the page content. */
export const categoryGallery: Record<string, SitePhoto[]> = {
  building_licenses: [photos.siteFoundation, photos.drafting, photos.villaDay],
  modifications: [photos.towersAmber, photos.siteRebar, photos.drafting],
  occupancy: [photos.villaPool, photos.villaDay, photos.compoundAerial],
  surveying: [photos.compoundAerial, photos.excavatorDesert, photos.siteFoundation],
  deeds: [photos.drafting, photos.signing, photos.siteFoundation],
  civil_defense: [photos.facadeGlass, photos.engineersPlans, photos.towersDark],
};
