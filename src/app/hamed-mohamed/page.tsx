import React from "react";
import type { Metadata } from "next";
import { arNum } from "@/lib/utils";
import { SITE_URL } from "@/config/officeConfig";
import { photos } from "@/data/photos";
import { Reveal, Entrance, WordReveal } from "@/components/anim";
import { ParallaxImg } from "@/components/Parallax";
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
   the sample, this page is the signature. Copy rules match the rest of
   the site: first person singular, documented facts only, Arabic-Indic
   numerals, no superlatives, no invented results. */

const HAMED_WHATSAPP = `https://wa.me/905060453906?text=${encodeURIComponent(
  "مرحباً حامد، أريد الاستفسار عن بناء موقع أو نظام ويب."
)}`;
const HAMED_PHONE_DISPLAY = arNum("+90 506 045 3906");
const HAMED_EMAIL = "hamed.m.abdelalim@gmail.com";

export const metadata: Metadata = {
  title: {
    absolute:
      "حامد محمد | مبرمج ومصمم مواقع في السعودية للمكاتب الهندسية والشركات",
  },
  description:
    "حامد محمد، مبرمج ومصمم مواقع وأنظمة ويب. هذا الموقع من تصميمه وبرمجته وكتابته بالكامل، وهو عينة حية من عمله: تصميم موقع مكتب هندسي أو شركة في السعودية، أنظمة ويب ولوحات إدارة، منصات طلب، ومواقع متعددة اللغات.",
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

const offerings = [
  {
    icon: BuildingIcon,
    title: "مواقع مكاتب هندسية وشركات",
    body: "موقع يعرض خدماتك بلغة عميلك ويجيب عن أسئلته قبل أن يتصل، مثل هذا الموقع الذي بنيته لمكتب استشارات هندسية ومساحية يخدم المملكة كلها.",
  },
  {
    icon: LayersIcon,
    title: "أنظمة ويب ولوحات إدارة",
    body: "أنظمة تعمل في الإنتاج كل يوم وتدير عملاً حقيقياً، ولوحات إدارة بصلاحيات متدرجة يتحكم بها صاحب النشاط وفريقه من غير أن يلمس الكود.",
  },
  {
    icon: HandshakeIcon,
    title: "منصات طلب ومتاجر",
    body: "طلب إلكتروني يصل بصاحب النشاط بعميله مباشرة على واتساب، مثل منصات بنيتها لمطاعم تعمل يومياً في إسطنبول وتستقبل طلباتها بنفسها.",
  },
  {
    icon: MessagesSquareIcon,
    title: "مواقع متعددة اللغات",
    body: "موقع واحد يخاطب كل سوق بلغته: بنيت مواقع بعشر لغات وبخمس لغات، بمحتوى مكتوب لكل لغة على حدة ومراعياً لثقافة قرائها.",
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

const steps = [
  {
    n: "01",
    title: "فهم النشاط",
    body: "أبدأ بفهم نشاطك وعملائك وما يبحثون عنه فعلاً، قبل أي حديث عن ألوان أو صفحات.",
  },
  {
    n: "02",
    title: "التصميم",
    body: "أصمم صفحاتك حول خدمتك الحقيقية وأسئلة عملائك المتكررة، وترى التصميم وتعلق عليه قبل أن أكتب سطراً واحداً من الكود.",
  },
  {
    n: "03",
    title: "البناء والاختبار",
    body: "أبني الموقع بمحتوى مكتوب لنشاطك لا بنصوص قوالب، وأختبره على الجوال والحاسوب قبل أن يراه أول زائر.",
  },
  {
    n: "04",
    title: "الإطلاق والمتابعة",
    body: "أطلق الموقع وأبقى على تواصل بعد الإطلاق، فتضيف صفحات وخدمات جديدة كلما كبر نشاطك واحتاجها.",
  },
];

export default function HamedMohamedPage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "حامد محمد",
    jobTitle: "مبرمج ومصمم مواقع وأنظمة ويب",
    url: `${SITE_URL.replace(/\/+$/, "")}/hamed-mohamed`,
    email: `mailto:${HAMED_EMAIL}`,
    sameAs: [
      "https://hamedmohamed.dev",
      "https://github.com/7amed3li",
      "https://www.linkedin.com/in/h-amedmohamed",
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* Hero: the man, beside the claim the whole page rests on */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <Entrance>
              <div className="doc-kicker">
                <span>المبرمج والمصمم</span>
              </div>
              <h1 className="font-display font-black text-ink-900 leading-[1.3] text-[2.75rem] sm:text-6xl lg:text-[5.4rem] mt-4">
                حامد محمد
              </h1>
              <p className="font-data font-bold text-slate-700 text-base sm:text-lg mt-3">
                مبرمج ومصمم مواقع وأنظمة ويب
              </p>
              <p className="text-lg leading-[1.95] text-slate-600 mt-5 max-w-2xl">
                الموقع الذي تتصفحه الآن من تصميمي وبرمجتي وكتابتي، من أول سطر
                في الكود إلى آخر جملة تقرأها. اعتبره عينة حية لما أقدمه: ما
                تراه هنا هو مستوى العمل نفسه الذي سيصلك في موقعك، لا صوراً
                مختارة من أرشيف.
              </p>
              <p className="text-lg leading-[1.95] text-slate-600 mt-4 max-w-2xl">
                أنا مهندس حاسوب ومطور ويب، وأعمل وحدي. تتعامل معي مباشرة من
                أول مكالمة إلى يوم الإطلاق، من غير وسطاء ولا مديري حسابات،
                فتصل ملاحظتك إلى من يكتب الكود نفسه.
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-7">
                <a
                  href={HAMED_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-data tap inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
                >
                  <WhatsAppIcon size={16} />
                  <span>ناقش مشروعك على واتساب</span>
                </a>
                <a
                  href="https://hamedmohamed.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-data tap inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-white text-ink-900 ring-1 ring-line hover:ring-brass-600 transition-shadow"
                >
                  <span>معرض أعمالي الكامل</span>
                  <ExternalLinkIcon size={14} />
                </a>
              </div>
              <div className="border-t border-line mt-9 pt-4 flex flex-wrap gap-x-6 gap-y-2 font-data text-xs text-slate-500">
                <span>مهندس حاسوب</span>
                <span>أعمل عن بعد من تركيا</span>
                <span>أخدم عملاء في السعودية وخارجها</span>
              </div>
            </Entrance>
          </div>

          <div className="lg:col-span-5">
            <Entrance delay={0.12}>
              <div className="relative aspect-[3/4] max-w-md mx-auto lg:max-w-none ring-1 ring-line overflow-hidden">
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
        </div>
      </section>

      {/* Proof strip: this site, counted */}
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

      {/* What he builds */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <SectionHead
          number="01"
          kicker="الخدمات"
          title="ماذا أبني للمكاتب الهندسية والشركات"
          intro="أبني للشركة التي تبيع خدمة وتحتاج موقعاً يعمل بجدية مثلها: من تصميم موقع مكتب هندسي يعرض خدماته واشتراطات مجاله بوضوح، إلى نظام ويب يدير العمل اليومي من الداخل."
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
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Selected work, as a text index with live links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <SectionHead
          number="02"
          kicker="معرض الأعمال"
          title="أعمال منشورة، افتحها بنفسك"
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
      </section>

      {/* Production record */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <SectionHead
          number="03"
          kicker="سجل الإنتاج"
          title="أرقام من أنظمة تعمل فعلياً"
          intro="قبل المواقع، بنيت أنظمة يستخدمها ناس حقيقيون كل يوم. هذه أرقام موثقة من ذلك الشغل، وهي طريقتي في العمل على موقعك أيضاً: قياس، واختبار، ثم إطلاق."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-9">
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

      {/* Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <SectionHead
          number="04"
          kicker="آلية العمل"
          title="كيف سنعمل معاً"
          intro="كل مشروع يمر بهذه الخطوات الأربع بنفس الترتيب، وتعرف في كل خطوة أين وصلنا وما الذي يأتي بعدها."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing band */}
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
              اكتب لي على واتساب وأرد عليك بنفسي. نحدد من أول محادثة ما يحتاجه
              مشروعك فعلاً وما لا يحتاجه، وبجدول واضح نتفق عليه قبل أن نبدأ.
              أعمل عن بعد من تركيا، وأخدم عملاء في السعودية وخارجها.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5 mt-8">
              <a
                href={HAMED_WHATSAPP}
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
