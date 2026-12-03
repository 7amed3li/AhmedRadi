import React from "react";
import type { Metadata } from "next";
import { arNum } from "@/lib/utils";
import { SITE_URL } from "@/config/officeConfig";
import { photos } from "@/data/photos";
import { Reveal, Entrance, WordReveal } from "@/components/anim";
import { ParallaxImg } from "@/components/Parallax";
import FaqAccordion from "@/components/FaqAccordion";
import {
  WhatsAppIcon,
  ArrowLeftIcon,
  ExternalLinkIcon,
  BuildingIcon,
  LayersIcon,
  HandshakeIcon,
  MessagesSquareIcon,
  CheckIcon,
} from "@/components/Icons";

/* The developer's own page, living on the site he built: the site is
   the sample, this page is the signature. Rebuilt to the Saudi-market
   research order: hero, quick answers, the case study first (named
   client, problem, result), live work, services as deliverables,
   Saudi requirements, written process, ownership, price logic with no
   published figures (his prices live in his own site's calculator),
   buyer-question FAQ, one WhatsApp action. First person singular,
   documented facts only, Arabic-Indic numerals, no superlatives. */

const HAMED_WA = `https://wa.me/905060453906?text=${encodeURIComponent(
  "مرحباً حامد، أنا مهتم ببناء موقع لمكتبنا الهندسي، وأريد عرض سعر."
)}`;
const HAMED_PHONE_DISPLAY = arNum("+90 506 045 3906");
const HAMED_EMAIL = "hamed.m.abdelalim@gmail.com";
const CALCULATOR_URL = "https://hamedmohamed.dev/ar/hire#calculator";

export const metadata: Metadata = {
  title: {
    absolute: "حامد محمد | مصمم ومبرمج مواقع للمكاتب الهندسية والشركات",
  },
  description:
    "أنا حامد محمد، مصمم ومبرمج مواقع. صممت وبرمجت هذا الموقع لمكتب هندسي في السعودية من الصفر. أبني مواقع عربية سريعة للمكاتب الهندسية والشركات، بتسليمات مكتوبة وملكية كاملة لك، وتواصل مباشر على واتساب وأرد في نفس اليوم. افتح أعمالي الحية وكلمني.",
  alternates: { canonical: "/hamed-mohamed" },
};

function SectionHead({
  number,
  kicker,
  title,
  intro,
}: {
  number: string;
  kicker: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-3xl mb-9 sm:mb-11 text-right">
      <div className="doc-kicker">
        <span className="tnum font-display">{arNum(number)}</span>
        <span>{kicker}</span>
      </div>
      <h2 className="text-[clamp(2.4rem,5vw,3.9rem)] font-black mt-4 leading-[1.32] text-ink-900">
        <WordReveal text={title} />
      </h2>
      {intro && (
        <p className="text-lg leading-[1.95] mt-4 text-slate-600">{intro}</p>
      )}
    </div>
  );
}

function QuoteButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={HAMED_WA}
      target="_blank"
      rel="noopener noreferrer"
      className={`font-data tap inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors ${className}`}
    >
      <WhatsAppIcon size={16} />
      <span>اطلب عرض سعر</span>
    </a>
  );
}

const quickAnswers = [
  {
    label: "من أنا",
    text: "مطور مستقل يعمل عن بعد، أبني موقعك بنفسي من التصميم إلى الإطلاق.",
  },
  {
    label: "ماذا أبني",
    text: "مواقع وأنظمة ويب للمكاتب الهندسية والشركات في السعودية: مواقع تعريفية، ولوحات إدارة، ومنصات طلب، ومواقع بعدة لغات.",
  },
  {
    label: "كم تستغرق",
    text: "المدة بحسب نطاق مشروعك، وتُكتب محددة في عرض السعر قبل أن نبدأ.",
  },
  {
    label: "كيف يُسعَّر",
    text: "عرض سعر مكتوب ثابت بعد محادثة واتساب مجانية، وتقدر تحسب تقدير مشروعك بنفسك من حاسبة الأسعار في موقعي.",
    link: { href: CALCULATOR_URL, label: "احسب تقدير مشروعك" },
  },
];

const siteProof = [
  { n: 14, label: "صفحة في هذا الموقع، كلها من تصميمي وبرمجتي وكتابتي" },
  { n: 12, label: "خدمة هندسية، لكل واحدة صفحة كاملة بمستنداتها وخطواتها" },
  { n: 4, label: "أدوات تفاعلية تخدم عملاء المكتب داخل الموقع نفسه" },
];

const siteTools = [
  "معالج اختيار الخدمة بحسب حالة العقار",
  "مولد قائمة المستندات المطلوبة",
  "مقارنة أنواع الرخص جنباً إلى جنب",
  "بحث فوري في كل صفحات الموقع",
];

const productionStats = [
  {
    value: arNum("1,713"),
    label: "مستخدماً نشطاً في نظام حضور بنيته لجامعة، يعمل في الإنتاج",
  },
  {
    value: arNum("1.53"),
    label: "مللي ثانية زمن استجابة في النظام نفسه، بعد أن كان ٩٤٫٩١ قبل إعادة تصميم التحقق",
  },
  {
    value: arNum("313"),
    label: "اختباراً آلياً كتبته لذلك النظام قبل أن يصل إلى مستخدميه",
  },
  {
    value: arNum("18"),
    label: "ملاحظة أمنية موثقة وجدتها وأصلحتها في أنظمة تعمل فعلياً",
  },
];

const works = [
  {
    name: "مكتب أحمد راضي للاستشارات الهندسية",
    domain: "ahmedradi.top",
    url: "https://www.ahmedradi.top",
    line: "هذا الموقع نفسه: أربع عشرة صفحة واثنتا عشرة خدمة وأدوات تفاعلية لعملاء المكتب.",
  },
  {
    name: "Healix Medical",
    domain: "healixistanbul.com.tr",
    url: "https://healixistanbul.com.tr",
    line: "منصة تنسيق علاجي دولية بخمس لغات، تخدم ٣٣ منشأة رعاية صحية متعاقدة في تركيا.",
  },
  {
    name: "Kardeşler Kebap",
    domain: "kardeslercihangir.com",
    url: "https://kardeslercihangir.com",
    line: "موقع مطعم في إسطنبول بعشر لغات، مع طلب إلكتروني عبر واتساب ولوحة تحكم لصاحبة المطعم.",
  },
  {
    name: "Lucky Sushi & Chinese",
    domain: "luckysushichinese.com.tr",
    url: "https://luckysushichinese.com.tr",
    line: "موقع سلسلة مطاعم بثلاثة فروع، وطلب واتساب منفصل لكل فرع، ولوحة إدارة بصلاحيات متدرجة.",
  },
  {
    name: "Cihangir Ev Yemekleri",
    domain: "cihangirevyemekler.com.tr",
    url: "https://cihangirevyemekler.com.tr",
    line: "موقع مطعم بقائمة طعام يومية يحدثها صاحب المطعم بنفسه، وطلب بسلة تعتمد السحب والإفلات.",
  },
  {
    name: "Genç Group İnşaat",
    domain: "gencgroupinsaat.com.tr",
    url: "https://gencgroupinsaat.com.tr",
    line: "موقع شركة إنشاءات بهوية مزدوجة لعلامتين تجاريتين، مع معرض مشاريع وصفحات خدمات.",
  },
];

const offerings = [
  {
    icon: BuildingIcon,
    title: "مواقع مكاتب هندسية وشركات",
    body: "موقع يعرض خدماتك بلغة عميلك ويجيب عن أسئلته قبل أن يتصل.",
    deliverables: [
      "صفحة كاملة لكل خدمة بمستنداتها وخطواتها",
      "طلبات واستفسارات تصل إلى واتساب مباشرة",
      "محتوى عربي مكتوب لنشاطك، لا نصوص قوالب",
      "بنية ظهور في جوجل من اليوم الأول",
    ],
  },
  {
    icon: LayersIcon,
    title: "أنظمة ويب ولوحات إدارة",
    body: "نظام يدير عملك اليومي من الداخل، ولوحة يتحكم بها فريقك من غير أن يلمس الكود.",
    deliverables: [
      "نظام يعمل في الإنتاج ويخدم مستخدمين حقيقيين",
      "لوحة إدارة بصلاحيات متدرجة لفريقك",
      "حسابات وصلاحيات بأيديكم من أول يوم",
      "شرح إدارة مكتوب قبل التسليم",
    ],
  },
  {
    icon: HandshakeIcon,
    title: "منصات طلب ومتاجر",
    body: "طلب إلكتروني يصل بعميلك إليك مباشرة، مثل منصات بنيتها لمطاعم تستقبل طلباتها بنفسها كل يوم.",
    deliverables: [
      "طلبات تصل إلى واتساب بلا وسيط",
      "ربط بوابات الدفع التي يختارها نشاطك",
      "إدارة المنتجات والطلبات بنفسك",
      "تجربة جوال سريعة، لأن أغلب عملائك منه",
    ],
  },
  {
    icon: MessagesSquareIcon,
    title: "مواقع متعددة اللغات",
    body: "موقع واحد يخاطب كل سوق بلغته، بمحتوى مكتوب لكل لغة على حدة ومراعٍ لثقافة قرائها.",
    deliverables: [
      "محتوى أصلي لكل لغة، لا ترجمة آلية",
      "اتجاه RTL سليم للعربية من الأساس",
      "روابط وبيانات وصفية لكل لغة",
      "بنيت مواقع بعشر لغات وبخمس لغات",
    ],
  },
];

const saudiRequirements = [
  {
    title: "الدفع كما يدفع عملاؤك",
    body: "مدى وApple Pay وSTC Pay، وخيارات التقسيط تابي وتمارا، عبر بوابة دفع مرخصة يختارها نشاطك وتربط باسمه.",
  },
  {
    title: "جاهزية الفوترة الإلكترونية",
    body: "بنية موقع ومتجر تراعي متطلبات الفوترة الإلكترونية إذا كان نشاطك مسجلاً ضريبياً.",
  },
  {
    title: "حماية البيانات الشخصية",
    body: "نماذج وموافقات وسياسات تراعي نظام حماية البيانات الشخصية PDPL في جمع بيانات عملائك ومعالجتها.",
  },
  {
    title: "عربي أولاً",
    body: "محتوى مكتوب بالعربية من الأساس لا مترجماً، باتجاه RTL سليم وخطوط عربية مقروءة على الجوال.",
  },
];

const steps = [
  {
    n: "01",
    title: "محادثة واتساب قصيرة",
    body: "نكتب لبعضنا على واتساب، أفهم نشاطك وعملاءك وما يحتاجه مشروعك فعلاً وما لا يحتاجه.",
    deliverable: "فهم مكتوب لنطاق المشروع",
  },
  {
    n: "02",
    title: "عرض سعر مكتوب ثابت",
    body: "يصلك عرض فيه النطاق والسعر والمدة محددة، قبل أن يبدأ أي عمل وقبل أي دفع.",
    deliverable: "عرض سعر مكتوب ثابت",
  },
  {
    n: "03",
    title: "تصميم تراجعه أولاً",
    body: "أصمم صفحاتك حول خدمتك وأسئلة عملائك المتكررة، وترى التصميم وتعلق عليه قبل أن أكتب سطراً واحداً من الكود.",
    deliverable: "تصميم تراجعه وتوافق عليه",
  },
  {
    n: "04",
    title: "بناء على مراحل",
    body: "أبني الموقع على مراحل، تستلم كل مرحلة وتجربها على جوالك قبل أن نكمل التي بعدها.",
    deliverable: "نسخ مرحلية تجربها بنفسك",
  },
  {
    n: "05",
    title: "إطلاق وتسليم كامل",
    body: "ينطلق موقعك، وينتقل إليك كل شيء باسمك، مع شرح لإدارة المحتوى ودعم بعد الإطلاق لمدة نتفق عليها كتابة.",
    deliverable: "موقع حي وملكية كاملة وشرح إدارة",
  },
];

const ownershipPoints = [
  "الدومين مسجل باسمك ومن حسابك",
  "الكود ومستودعه ملكك بالكامل",
  "الاستضافة ولوحة الإدارة بصلاحياتك الكاملة",
  "حسابات الدفع والتحليلات باسم نشاطك",
  "دعم بعد الإطلاق لمدة نتفق عليها كتابة قبل البدء",
];

const priceFactors = [
  "نوع المشروع: موقع تعريفي، متجر، منصة طلب، أم نظام ويب بلوحة إدارة",
  "عدد الصفحات والخدمات التي ستعرضها",
  "عدد اللغات واتجاهاتها",
  "الوظائف والتكاملات: دفع إلكتروني، حجز، حسابات مستخدمين، ربط أنظمة خارجية",
  "جاهزية المحتوى: نصوص وصور عندك، أم أكتبها وأجهزها لك",
  "مدة الدعم التي تريدها بعد الإطلاق",
];

const faqItems: { question: string; answer: React.ReactNode; schema: string }[] = [
  {
    question: "كم تكلفة تصميم موقع مكتب هندسي؟",
    answer: (
      <>
        تتحدد التكلفة بنطاق المشروع: عدد الصفحات والخدمات، وعدد اللغات،
        والوظائف المطلوبة مثل الدفع الإلكتروني والحجز ولوحات الإدارة،
        وجاهزية المحتوى عندك. تقدر تحسب تقدير مشروعك بنفسك من{" "}
        <a
          href={CALCULATOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-ink-900 underline decoration-brass-600 underline-offset-4"
        >
          حاسبة الأسعار في موقعي
        </a>
        ، وبعد محادثة واتساب مجانية قصيرة يصلك عرض سعر مكتوب ثابت بسعر
        نهائي ومدة محددة، قبل أن يبدأ أي عمل وقبل أي دفع.
      </>
    ),
    schema:
      "تتحدد التكلفة بنطاق المشروع: عدد الصفحات والخدمات، وعدد اللغات، والوظائف المطلوبة مثل الدفع الإلكتروني والحجز ولوحات الإدارة، وجاهزية المحتوى عندك. تقدر تحسب تقدير مشروعك بنفسك من حاسبة الأسعار في موقعي: https://hamedmohamed.dev/ar/hire#calculator ، وبعد محادثة واتساب مجانية قصيرة يصلك عرض سعر مكتوب ثابت بسعر نهائي ومدة محددة، قبل أن يبدأ أي عمل وقبل أي دفع.",
  },
  {
    question: "هل أنت شركة سعودية؟",
    answer:
      "لا، أنا مطور مستقل أعمل عن بعد من تركيا، ولست شركة ولا وكالة. معنى ذلك لنشاطك أنك تتعامل مع شخص واحد مسؤول عن موقعك من أول محادثة إلى التسليم، وتحصل على عرض سعر مكتوب ثابت قبل أي دفع، وتنتقل إليك ملكية الدومين والكود والحسابات كاملة باسمك. موقع مكتب أحمد راضي الذي تتصفحه الآن هو عملي مع السوق السعودي، وهو مفتوح أمامك بالكامل لتفحصه وتحكم.",
    schema:
      "لا، أنا مطور مستقل أعمل عن بعد من تركيا، ولست شركة ولا وكالة. معنى ذلك لنشاطك أنك تتعامل مع شخص واحد مسؤول عن موقعك من أول محادثة إلى التسليم، وتحصل على عرض سعر مكتوب ثابت قبل أي دفع، وتنتقل إليك ملكية الدومين والكود والحسابات كاملة باسمك. موقع مكتب أحمد راضي الذي تتصفحه الآن هو عملي مع السوق السعودي، وهو مفتوح أمامك بالكامل لتفحصه وتحكم.",
  },
  {
    question: "أنت خارج السعودية، كيف سنعمل معاً؟",
    answer:
      "نعمل على واتساب مباشرة، وتوقيت تركيا هو توقيت السعودية نفسه فلا فرق ساعات بيننا. أرسل لك نسخاً مرحلية تجربها على جوالك وتعلق عليها، ونتحدث بمكالمة عند الحاجة، وأرد عليك بنفسي في نفس اليوم. وكل الاتفاقات بيننا مكتوبة: النطاق والسعر والمدة قبل البدء، وتسليم مرحلي تراه بنفسك.",
    schema:
      "نعمل على واتساب مباشرة، وتوقيت تركيا هو توقيت السعودية نفسه فلا فرق ساعات بيننا. أرسل لك نسخاً مرحلية تجربها على جوالك وتعلق عليها، ونتحدث بمكالمة عند الحاجة، وأرد عليك بنفسي في نفس اليوم. وكل الاتفاقات بيننا مكتوبة: النطاق والسعر والمدة قبل البدء، وتسليم مرحلي تراه بنفسك.",
  },
  {
    question: "كم يستغرق بناء الموقع؟",
    answer:
      "بحسب نطاق المشروع وحجم محتواه. المدة لا تبقى تقديراً شفهياً: تُكتب محددة في عرض السعر قبل أن نبدأ، ويبنى الموقع على مراحل تستلم كل واحدة منها وتجربها على جوالك، فترى التقدم بنفسك بدل أن تنتظر موعداً واحداً بعيداً.",
    schema:
      "بحسب نطاق المشروع وحجم محتواه. المدة لا تبقى تقديراً شفهياً: تُكتب محددة في عرض السعر قبل أن نبدأ، ويبنى الموقع على مراحل تستلم كل واحدة منها وتجربها على جوالك، فترى التقدم بنفسك بدل أن تنتظر موعداً واحداً بعيداً.",
  },
  {
    question: "من يملك الموقع والكود بعد التسليم؟",
    answer:
      "أنت، بالكامل. الدومين والاستضافة والكود والحسابات كلها باسمك وبصلاحياتك الكاملة من أول يوم، وتستطيع تغيير المطور متى شئت من غير أن يتعطل موقعك. هذا مكتوب في اتفاقنا قبل أن نبدأ، لا وعداً شفهياً عند التسليم.",
    schema:
      "أنت، بالكامل. الدومين والاستضافة والكود والحسابات كلها باسمك وبصلاحياتك الكاملة من أول يوم، وتستطيع تغيير المطور متى شئت من غير أن يتعطل موقعك. هذا مكتوب في اتفاقنا قبل أن نبدأ، لا وعداً شفهياً عند التسليم.",
  },
  {
    question: "ما التقنيات التي تبني بها المواقع والأنظمة؟",
    answer:
      "أبني بـ Node.js وTypeScript في الخلفية، وReact وNext.js في الواجهة، وPostgreSQL لقواعد البيانات، مع اختبارات آلية ونشر مستمر. اخترتها لأنها تمنح موقعك سرعة عالية على الجوال، وعربية باتجاه RTL سليم، وقدرة على النمو من موقع تعريفي إلى نظام كامل من غير إعادة بناء.",
    schema:
      "أبني بـ Node.js وTypeScript في الخلفية، وReact وNext.js في الواجهة، وPostgreSQL لقواعد البيانات، مع اختبارات آلية ونشر مستمر. اخترتها لأنها تمنح موقعك سرعة عالية على الجوال، وعربية باتجاه RTL سليم، وقدرة على النمو من موقع تعريفي إلى نظام كامل من غير إعادة بناء.",
  },
];

export default function HamedMohamedPage() {
  const base = SITE_URL.replace(/\/+$/, "");
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "حامد محمد",
    alternateName: ["Hamed Mohamed", "حامد محمد عبد العليم"],
    jobTitle: "مصمم ومبرمج مواقع",
    url: `${base}/hamed-mohamed`,
    email: `mailto:${HAMED_EMAIL}`,
    sameAs: [
      "https://hamedmohamed.dev",
      "https://github.com/7amed3li",
      "https://www.linkedin.com/in/h-amedmohamed",
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.schema },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero: name and role, then his photo, then one paragraph and
          one action. On desktop the photo takes the side column. */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7 lg:row-start-1">
            <Entrance>
              <div className="doc-kicker">
                <span>المبرمج والمصمم</span>
              </div>
              <h1 className="font-display font-black text-ink-900 leading-[1.3] text-[2.75rem] sm:text-6xl lg:text-[5.4rem] mt-4">
                حامد محمد
              </h1>
              <p className="font-data font-bold text-slate-700 text-base sm:text-lg mt-3">
                مصمم ومبرمج مواقع للمكاتب الهندسية والشركات في السعودية
              </p>
            </Entrance>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2">
            <Entrance delay={0.1} className="lg:h-full lg:flex lg:flex-col">
              <div className="relative aspect-[4/5] lg:aspect-auto lg:flex-1 lg:min-h-0 lg:max-h-[600px] w-full max-w-sm mx-auto lg:max-w-none ring-1 ring-line overflow-hidden">
                <ParallaxImg
                  src={photos.hamedPortrait.src}
                  alt={photos.hamedPortrait.alt}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  priority
                  className="absolute inset-0"
                  imgClassName="object-top"
                />
              </div>
              <div className="h-[3px] bg-brass-600 w-1/3 mt-4" aria-hidden="true" />
            </Entrance>
          </div>

          <div className="lg:col-span-7 lg:row-start-2">
            <Entrance delay={0.16}>
              <p className="text-lg leading-[1.95] text-slate-600 max-w-2xl">
                الموقع الذي تتصفحه الآن من تصميمي وبرمجتي وكتابتي، من أول
                سطر في الكود إلى آخر جملة تقرأها، فاعتبره عينة حية لما
                أقدمه: ما تراه هنا هو مستوى العمل نفسه الذي سيصلك في
                موقعك. أنا مهندس حاسوب ومطور ويب أعمل وحدي، فتتعامل معي
                مباشرة من أول محادثة إلى يوم الإطلاق، وتصل ملاحظتك إلى من
                يكتب الكود نفسه.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-7">
                <QuoteButton />
                <a
                  href="#works"
                  className="tap font-data text-sm font-bold text-ink-900 underline decoration-brass-600 underline-offset-8 hover:decoration-ink-900 transition-colors"
                >
                  شاهد أعمالي الحية
                </a>
                <a
                  href="https://hamedmohamed.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap inline-flex items-center gap-1.5 font-data text-sm font-bold text-slate-600 hover:text-ink-900 transition-colors"
                >
                  <span>معرض أعمالي الكامل</span>
                  <ExternalLinkIcon size={13} />
                </a>
              </div>
              <div className="border-t border-line mt-8 pt-4 flex flex-wrap gap-x-6 gap-y-2 font-data text-xs text-slate-500">
                <span>مهندس حاسوب</span>
                <span>أعمل عن بعد من تركيا</span>
                <span>أخدم عملاء في السعودية وخارجها</span>
                <span>أرد في نفس اليوم</span>
              </div>
            </Entrance>
          </div>
        </div>
      </section>

      {/* Quick answers: who, what, how long, how priced */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <Reveal>
          <div className="bg-white ring-1 ring-line">
            <div className="px-5 sm:px-6 pt-4 pb-3 border-b border-line flex items-center justify-between">
              <span className="doc-kicker">
                <span>إجابة سريعة</span>
              </span>
              <span className="font-data text-xs text-slate-500">
                أربع أسئلة قبل أن تكمل القراءة
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border-t border-line">
              {quickAnswers.map((q) => (
                <div key={q.label} className="bg-white p-5 sm:p-6">
                  <h2 className="font-data text-[13px] font-bold text-ink-900">
                    {q.label}
                  </h2>
                  <p className="text-[15px] text-slate-600 leading-[1.9] mt-2">
                    {q.text}
                  </p>
                  {q.link && (
                    <a
                      href={q.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap inline-flex items-center gap-1.5 font-data text-[13px] font-bold text-ink-900 underline decoration-brass-600 underline-offset-4 mt-2"
                    >
                      <span>{q.link.label}</span>
                      <ExternalLinkIcon size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 01 · Case study: this site, named client, problem, result */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <SectionHead
          number="01"
          kicker="دراسة حالة"
          title="هذا الموقع نفسه: موقع مكتب هندسي بنيته كاملاً"
        />
        <Reveal>
          <p className="text-lg leading-[1.95] text-slate-600 max-w-3xl -mt-2">
            مكتب أحمد راضي للاستشارات الهندسية والمساحية في السعودية كان
            يحتاج موقعاً يشرح خدماته النظامية الاثنتي عشرة بمستنداتها
            وخطواتها، ويحوّل الزائر إلى محادثة واتساب مباشرة بدل المكالمات
            والنماذج التي تضيع. بنيت له هذا الموقع الذي تتصفحه الآن بنفسي
            من الصفر: تصميماً وبرمجة وكتابة. النتيجة أربع عشرة صفحة، وصفحة
            كاملة لكل خدمة بمستنداتها وخطواتها، وأربع أدوات تفاعلية تخدم
            عملاء المكتب داخل الموقع، وتواصل واتساب فقط بلا أي رقم اتصال.
            افتح أي صفحة فيه واحكم على العمل بنفسك.
          </p>
        </Reveal>
      </section>

      {/* Proof band: this site, counted */}
      <section className="bg-ink-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {siteProof.map((s) => (
                <div key={s.label} className="border-r-2 border-brass-600 pr-5">
                  <span className="display-num block text-5xl sm:text-6xl text-white">
                    {arNum(s.n)}
                  </span>
                  <span className="block text-slate-300 leading-[1.9] mt-2 text-[15px]">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/12 mt-9 pt-6 grid md:grid-cols-2 gap-x-10 gap-y-5">
              <ul className="space-y-2.5 text-[15px] text-slate-300">
                {siteTools.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <CheckIcon size={16} className="shrink-0 mt-1.5" />
                    <span className="leading-[1.9]">{t}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5 text-[15px] text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckIcon size={16} className="shrink-0 mt-1.5" />
                  <span className="leading-[1.9]">
                    خط عربي مختار للقراءة الطويلة، بأحجام وتباعد سطور مدروسين
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon size={16} className="shrink-0 mt-1.5" />
                  <span className="leading-[1.9]">
                    أرقام عربية في كل صفحة، من العناوين إلى المواعيد والأسعار
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Production record, inside the case-study flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Reveal>
          <h3 className="font-display font-bold text-ink-900 text-2xl sm:text-3xl leading-[1.4]">
            وقبل المواقع، أنظمة تعمل في الإنتاج كل يوم
          </h3>
          <p className="text-slate-600 leading-[1.95] mt-3 max-w-3xl">
            هذه أرقام موثقة من شغلي على أنظمة يستخدمها ناس حقيقيون، وهي
            طريقة عملي على موقعك أيضاً: قياس، واختبار، ثم إطلاق.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-9 mt-9">
          {productionStats.map((s) => (
            <div key={s.label} className="border-r-2 border-brass-600 pr-5">
              <span className="display-num block text-5xl text-ink-900">
                {s.value}
              </span>
              <span className="block text-slate-600 leading-[1.9] mt-2 text-[15px]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
        <p className="font-data text-sm text-slate-600 border-t border-line mt-10 pt-5">
          أدواتي اليومية: Node.js وTypeScript وReact وNext.js وPostgreSQL، مع
          واجهات برمجية REST واختبارات آلية ونشر مستمر.
        </p>
      </section>

      {/* 02 · Live work */}
      <section
        id="works"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 scroll-mt-24"
      >
        <SectionHead
          number="02"
          kicker="معرض الأعمال"
          title="أعمال حية، افتحها بنفسك"
          intro="كل مشروع في هذه القائمة موقع حي يعمل الآن. افتح أي واحد منها واحكم على العمل من المتصفح، لا من كلامي عنه."
        />
        <div className="border-t border-line">
          {works.map((w) => (
            <a
              key={w.domain}
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tap group grid sm:grid-cols-12 gap-1 sm:gap-4 items-baseline py-5 border-b border-line px-2 -mx-2 hover:bg-mist transition-colors"
            >
              <span className="sm:col-span-4 font-display font-bold text-ink-900 text-xl leading-snug">
                {w.name}
              </span>
              <span className="sm:col-span-5 text-slate-600 leading-[1.9]">
                {w.line}
              </span>
              <span className="sm:col-span-3 font-data text-[13px] font-bold text-slate-500 group-hover:text-ink-900 transition-colors flex items-center gap-1.5 sm:justify-end">
                {w.domain}
                <ExternalLinkIcon size={13} />
              </span>
            </a>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8">
          <QuoteButton />
          <span className="font-data text-xs text-slate-500">
            أرد عليك بنفسي في نفس اليوم
          </span>
        </div>
      </section>

      {/* 03 · Services as deliverables */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <SectionHead
          number="03"
          kicker="الخدمات"
          title="ماذا أبني، وماذا ستستلم"
          intro="أبني للشركة التي تبيع خدمة وتحتاج موقعاً يعمل بجدية مثلها. تحت كل خدمة ما ستستلمه فعلاً، بنداً بنداً."
        />
        <div className="grid sm:grid-cols-2 gap-5">
          {offerings.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.06}>
              <div className="h-full bg-white ring-1 ring-line p-6 sm:p-7">
                <span className="w-11 h-11 flex items-center justify-center bg-paper ring-1 ring-line text-ink-900">
                  <o.icon size={20} />
                </span>
                <h3 className="font-bold text-ink-900 text-xl mt-4">{o.title}</h3>
                <p className="text-slate-600 leading-[1.95] mt-2">{o.body}</p>
                <p className="font-data text-[13px] font-bold text-ink-900 mt-5 mb-2.5">
                  ستستلم
                </p>
                <ul className="space-y-2 text-[15px] text-slate-600">
                  {o.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckIcon size={15} className="shrink-0 mt-1.5" />
                      <span className="leading-[1.85]">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 04 · Saudi requirements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <SectionHead
          number="04"
          kicker="متطلبات السوق السعودي"
          title="ما يحتاجه موقعك في السعودية، أبنيه من البداية"
          intro="للموقع الذي يبيع في السعودية متطلبات محددة في الدفع والفوترة والبيانات واللغة. هذه ليست إضافات تُركَّب لاحقاً، بل أساس أبني عليه من أول سطر."
        />
        <div className="grid sm:grid-cols-2 gap-5">
          {saudiRequirements.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <div className="h-full bg-white ring-1 ring-line p-6 sm:p-7 border-r-2 border-r-brass-600">
                <h3 className="font-bold text-ink-900 text-xl">{r.title}</h3>
                <p className="text-slate-600 leading-[1.95] mt-2">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 05 · Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <SectionHead
          number="05"
          kicker="آلية العمل"
          title="كيف سنعمل معاً، خطوة بخطوة"
          intro="كل مشروع يمر بهذه الخطوات الخمس بنفس الترتيب، ولكل خطوة تسليم تراه بنفسك قبل أن ننتقل إلى التي بعدها."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <div className="h-full bg-white ring-1 ring-line p-6">
                <span className="tnum font-display block text-4xl text-ink-900">
                  {arNum(s.n)}
                </span>
                <h3 className="font-bold text-ink-900 text-lg mt-3">{s.title}</h3>
                <p className="text-slate-600 leading-[1.95] mt-2 text-[15px]">
                  {s.body}
                </p>
                <p className="font-data text-[13px] text-slate-500 border-t border-line mt-4 pt-3">
                  <span className="font-bold text-ink-900">تستلم: </span>
                  {s.deliverable}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 06 · Ownership and support */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <SectionHead
          number="06"
          kicker="الملكية والدعم"
          title="موقعك ملكك، بالكامل ومن أول يوم"
        />
        <div className="grid lg:grid-cols-12 gap-8 -mt-2">
          <p className="lg:col-span-5 text-lg leading-[1.95] text-slate-600">
            أبني موقعك على حساباتك أنت، لا على حساباتي. عند التسليم يكون كل
            شيء باسمك وتحت صلاحياتك الكاملة، وتستطيع تغيير المطور متى شئت
            من غير أن يتعطل موقعك يوماً واحداً. هذا مكتوب في اتفاقنا قبل أن
            نبدأ.
          </p>
          <ul className="lg:col-span-7 space-y-3">
            {ownershipPoints.map((p) => (
              <li
                key={p}
                className="flex items-start gap-2.5 bg-white ring-1 ring-line px-5 py-4"
              >
                <CheckIcon size={16} className="shrink-0 mt-1.5" />
                <span className="leading-[1.9] text-slate-700">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 07 · Price logic, no published figures */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <SectionHead
          number="07"
          kicker="السعر"
          title="كيف يُسعَّر مشروعك"
          intro="لا أنشر سعراً جاهزاً، لأن مشروعك ليس منتجاً جاهزاً. سعر أي موقع يتحدد بعوامل واضحة، وهذه هي العوامل التي يدور حولها سعرك فقط:"
        />
        <div className="grid lg:grid-cols-12 gap-8 -mt-2">
          <ul className="lg:col-span-7 space-y-3">
            {priceFactors.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2.5 bg-white ring-1 ring-line px-5 py-4"
              >
                <CheckIcon size={16} className="shrink-0 mt-1.5" />
                <span className="leading-[1.9] text-slate-700">{f}</span>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-5">
            <div className="bg-ink-950 text-white p-6 sm:p-7">
              <h3 className="font-display font-bold text-xl leading-snug">
                احسب تقدير مشروعك بنفسك
              </h3>
              <p className="text-slate-300 leading-[1.95] mt-3 text-[15px]">
                في موقعي حاسبة أسعار تفاعلية: تختار نوع مشروعك وعدد لغاته
                ومزاياه، فيظهر لك تقدير فوري قبل أن نتكلم.
              </p>
              <a
                href={CALCULATOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="tap inline-flex items-center gap-2 font-data text-sm font-bold bg-paper text-ink-950 px-5 py-3 mt-5 hover:bg-white transition-colors"
              >
                <span>افتح حاسبة الأسعار</span>
                <ExternalLinkIcon size={14} />
              </a>
              <p className="text-slate-300 leading-[1.95] mt-5 text-[15px] border-t border-white/12 pt-4">
                وبعد محادثة واتساب مجانية قصيرة يصلك عرض سعر مكتوب ثابت:
                سعر نهائي ومدة محددة قبل أن يبدأ العمل وقبل أي دفع، ولا
                رسوم تظهر لاحقاً.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 08 · FAQ, buyers' own questions, price first */}
      <section
        id="faq"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 scroll-mt-24"
      >
        <SectionHead
          number="08"
          kicker="أسئلة شائعة"
          title="أسئلة يسألها أصحاب المكاتب والشركات"
        />
        <div className="max-w-4xl -mt-2">
          <FaqAccordion
            items={faqItems.map((f) => ({
              question: f.question,
              answer: f.answer,
            }))}
          />
        </div>
      </section>

      {/* Closing band: one action */}
      <section className="bg-ink-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Reveal>
            <p
              aria-hidden="true"
              className="font-hand text-brass-300 text-5xl sm:text-6xl leading-none -rotate-2 origin-bottom-right mb-5 select-none"
            >
              حامد محمد
            </p>
            <h2 className="font-display font-black text-white leading-[1.32] text-[clamp(2.2rem,5vw,3.6rem)] max-w-3xl">
              عندك مشروع موقع أو نظام؟
            </h2>
            <p className="text-lg leading-[1.95] text-slate-300 mt-4 max-w-3xl">
              اكتب لي على واتساب وأرد عليك بنفسي في نفس اليوم. نحدد من أول
              محادثة ما يحتاجه مشروعك فعلاً وما لا يحتاجه، ويصلك عرض سعر
              مكتوب ثابت قبل أن نبدأ. أعمل عن بعد من تركيا، وأخدم عملاء في
              السعودية وخارجها.
            </p>
            <div className="mt-8">
              <a
                href={HAMED_WA}
                target="_blank"
                rel="noopener noreferrer"
                className="font-data tap inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold bg-paper text-ink-950 hover:bg-white transition-colors"
              >
                <WhatsAppIcon size={16} />
                <span>اطلب عرض سعر</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5 mt-9 border-t border-white/12 pt-6">
              <a
                href={HAMED_WA}
                target="_blank"
                rel="noopener noreferrer"
                className="tap block group"
              >
                <span className="flex items-center gap-2 text-[12px] text-slate-400 mb-1">
                  <WhatsAppIcon size={14} />
                  تواصل واتساب مع حامد محمد
                </span>
                <span className="display-num block text-[1.7rem] text-white group-hover:text-brass-300 transition-colors">
                  {HAMED_PHONE_DISPLAY}
                </span>
              </a>
              <div className="flex flex-col gap-2 font-data text-sm">
                <a
                  href={`mailto:${HAMED_EMAIL}`}
                  className="tap text-slate-300 hover:text-white transition-colors"
                >
                  {HAMED_EMAIL}
                </a>
                <a
                  href="https://hamedmohamed.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <span>hamedmohamed.dev</span>
                  <ArrowLeftIcon size={13} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
