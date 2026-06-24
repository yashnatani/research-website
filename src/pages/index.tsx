import { useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Leaf, Recycle, Heart } from 'lucide-react';
import { Helmet } from '@dr.pogodin/react-helmet';

// ─── Constants ────────────────────────────────────────────────────────────────
const SITE_URL = 'https://maisonelara.com';
const PAGE_URL = SITE_URL;
const PAGE_TITLE = 'Maison Elara — Sustainable Boutique Fashion';
const PAGE_DESCRIPTION =
  'Discover Maison Elara — slow fashion for the considered woman. Certified organic fabrics, small-batch production, and timeless designs crafted to last a lifetime.';
const OG_IMAGE = `${SITE_URL}/airo-assets/images/pages/home/hero`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Maison Elara',
      url: `${SITE_URL}/`,
      description: PAGE_DESCRIPTION,
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Maison Elara',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/airo-assets/images/logo/horizontal`,
        contentUrl: `${SITE_URL}/airo-assets/images/logo/horizontal`,
      },
      sameAs: [],
      description:
        'Maison Elara is a sustainable boutique clothing brand offering slow fashion for the considered woman.',
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}/#webpage`,
      url: `${PAGE_URL}/`,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      datePublished: '2026-06-08',
      dateModified: '2026-06-19',
    },
    {
      '@type': 'ClothingStore',
      '@id': `${SITE_URL}/#store`,
      name: 'Maison Elara',
      url: `${SITE_URL}/`,
      description:
        'Sustainable boutique clothing brand offering slow fashion — certified organic fabrics, small-batch production, timeless design.',
      currenciesAccepted: 'GBP',
      priceRange: '££',
    },
  ],
};

// ─── Fade-in on scroll wrapper ────────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Featured product card ────────────────────────────────────────────────────
function ProductCard({
  slot,
  name,
  price,
  tag,
  className = '',
}: {
  slot: string;
  name: string;
  price: string;
  tag?: string;
  className?: string;
}) {
  return (
    <article className={`group relative overflow-hidden ${className}`} aria-label={`${name} — ${price}`}>
      <div className="relative overflow-hidden w-full h-full">
        <motion.img
          src={`/airo-assets/images/${slot}`}
          alt={`${name}, ${price}`}
          width={500}
          height={650}
          loading="lazy"
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        {tag && (
          <span
            className="absolute top-4 left-4 text-[10px] tracking-[0.15em] uppercase bg-background text-foreground px-3 py-1.5"
            aria-label={tag}
          >
            {tag}
          </span>
        )}
        {/* Hover overlay — hidden from AT since the link is the interactive element */}
        <motion.div
          className="absolute inset-0 bg-foreground/40 flex flex-col justify-end p-6"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          aria-hidden="true"
        >
          {/* bg-foreground/40 over a mid-tone image gives ~4.5:1 for white text */}
          <p className="text-white font-heading text-lg leading-tight mb-1">{name}</p>
          <p className="text-white/90 text-sm tracking-wide">{price}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-white border border-white/70 px-4 py-2 w-fit">
            Quick Shop
          </span>
        </motion.div>
        {/* Accessible link covers the whole card */}
        <Link
          to="/shop"
          className="absolute inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label={`Shop ${name} — ${price}`}
        />
      </div>
    </article>
  );
}

// ─── Homepage ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const emailId = useId();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />

        {/* Open Graph */}
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="Maison Elara — sustainable fashion editorial, woman in natural linen outdoors" />
        <meta property="og:image:width" content="1920" />
        <meta property="og:image:height" content="1080" />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <meta name="twitter:image:alt" content="Maison Elara — sustainable fashion editorial" />

        {/* JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main id="main-content" tabIndex={-1}>

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section
          ref={heroRef}
          className="relative h-[92vh] min-h-[600px] overflow-hidden"
          aria-label="Hero — Summer 2026 Collection"
        >
          <motion.div className="absolute inset-0" style={{ y: heroY }} aria-hidden="true">
            <img
              src="/airo-assets/images/pages/home/hero"
              alt=""
              aria-hidden="true"
              width={1920}
              height={1080}
              fetchPriority="high"
              loading="eager"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
          </motion.div>

          <div className="relative z-10 h-full flex flex-col justify-end pb-20 px-8 md:px-16 lg:px-24 max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="text-white/80 text-xs tracking-[0.25em] uppercase mb-5"
            >
              New Collection — Summer 2026
            </motion.p>
            {/* H1 — one per page, describes the page purpose */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
              className="font-heading text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] tracking-tight mb-6"
            >
              Worn with<br />intention.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
              className="text-white/85 text-base md:text-lg leading-relaxed mb-8 max-w-md"
            >
              Slow fashion for the considered woman. Each piece made from natural fibres, crafted to last.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65, ease: 'easeOut' }}
            >
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-white border border-white/70 px-7 py-3.5 hover:bg-white hover:text-foreground transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore the Collection
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ── FEATURED COLLECTION — asymmetric bento ───────────────────────── */}
        <section
          className="py-24 px-6 md:px-12 lg:px-20 container mx-auto"
          aria-labelledby="featured-heading"
        >
          <FadeIn className="mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-foreground/50 mb-2" aria-hidden="true">Featured</p>
            <h2 id="featured-heading" className="font-heading text-4xl md:text-5xl text-foreground">The Summer Edit</h2>
          </FadeIn>

          {/* Asymmetric bento grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5" role="list" aria-label="Featured products">
            {/* Large anchor */}
            <div role="listitem" className="col-span-1 row-span-2 md:row-span-2">
              <FadeIn delay={0.1}>
                <ProductCard
                  slot="pages/home/featured-large"
                  name="The Elara Linen Dress"
                  price="£285"
                  tag="Bestseller"
                  className="h-[480px] md:h-[640px]"
                />
              </FadeIn>
            </div>

            <div role="listitem" className="col-span-1">
              <FadeIn delay={0.2}>
                <ProductCard
                  slot="pages/home/featured-card-1"
                  name="Washed Silk Blouse"
                  price="£195"
                  className="h-[230px] md:h-[308px]"
                />
              </FadeIn>
            </div>

            <div role="listitem" className="col-span-1 hidden md:block">
              <FadeIn delay={0.25}>
                <ProductCard
                  slot="pages/home/featured-card-2"
                  name="Terracotta Wrap Skirt"
                  price="£165"
                  tag="New"
                  className="h-[230px] md:h-[308px]"
                />
              </FadeIn>
            </div>

            <div role="listitem" className="col-span-1">
              <FadeIn delay={0.3}>
                <ProductCard
                  slot="pages/home/featured-card-3"
                  name="Organic Knit Cardigan"
                  price="£245"
                  className="h-[230px] md:h-[308px]"
                />
              </FadeIn>
            </div>

            {/* Text card */}
            <div role="listitem" className="col-span-1 hidden md:block">
            <FadeIn delay={0.35}>
              <div className="h-[230px] md:h-[308px] bg-primary flex flex-col justify-end p-8">
                <p className="font-heading text-2xl text-white leading-snug mb-4">
                  New arrivals, every fortnight.
                </p>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-white/90 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  aria-label="View all new arrivals"
                >
                  View all <ArrowRight size={12} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </FadeIn>
            </div>
          </div>
        </section>

        {/* ── BRAND VALUES ─────────────────────────────────────────────────── */}
        <section
          className="py-20 bg-muted"
          aria-labelledby="values-heading"
        >
          <div className="container mx-auto px-6 md:px-12">
            <FadeIn className="mb-14 text-center">
              <p className="text-xs tracking-[0.2em] uppercase text-foreground/50 mb-2" aria-hidden="true">Our Commitment</p>
              <h2 id="values-heading" className="font-heading text-4xl md:text-5xl text-foreground">Made differently.</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:divide-x divide-border/30">
              {[
                {
                  Icon: Leaf,
                  title: 'Sustainable',
                  body: 'Every fabric is certified organic or recycled. We trace every thread back to its source — no exceptions.',
                  iconLabel: 'Leaf icon representing sustainability',
                },
                {
                  Icon: Heart,
                  title: 'Slow-Made',
                  body: "Small-batch production in family-run ateliers. Each piece takes time — and that's exactly the point.",
                  iconLabel: 'Heart icon representing slow-made craftsmanship',
                },
                {
                  Icon: Recycle,
                  title: 'Considered',
                  body: "Packaging is compostable. Shipping is carbon-offset. And when you're done, we'll take it back.",
                  iconLabel: 'Recycle icon representing considered consumption',
                },
              ].map((pillar, i) => (
                <FadeIn key={pillar.title} delay={i * 0.15} className="px-8 md:px-12 py-10 md:py-0 first:pl-0 last:pr-0">
                  <div
                    className="mb-6 w-12 h-12 border border-primary/40 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <pillar.Icon size={18} strokeWidth={1.2} className="text-primary" aria-label={pillar.iconLabel} />
                  </div>
                  <h3 className="font-heading text-2xl text-foreground mb-3">{pillar.title}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">{pillar.body}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── BRAND STORY TEASER ───────────────────────────────────────────── */}
        <section
          className="py-24 container mx-auto px-6 md:px-12 lg:px-20"
          aria-labelledby="story-heading"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            <FadeIn delay={0.1}>
              <div className="relative">
                <img
                  src="/airo-assets/images/pages/home/brand-story"
                  alt="A textile designer selecting fabric rolls inside the Maison Elara sustainable workshop"
                  width={900}
                  height={675}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-primary hidden md:block" aria-hidden="true" />
              </div>
            </FadeIn>

            <FadeIn delay={0.25}>
              <p className="text-xs tracking-[0.2em] uppercase text-foreground/50 mb-4" aria-hidden="true">Our Story</p>
              <h2 id="story-heading" className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-6">
                Fashion that<br />respects the earth.
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Maison Elara was born from a simple belief: that beautiful clothing and a healthy planet are not in conflict. We work with small, independent makers across Portugal, India, and Japan — places where craft is still passed down through generations.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-8">
                Every collection is designed to be worn for years, not seasons. Timeless cuts, natural dyes, and fabrics that soften beautifully with age.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-foreground border-b border-foreground/40 pb-1 hover:border-foreground transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Read our story <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </FadeIn>
          </div>
        </section>

        {/* ── NEW ARRIVALS STRIP ───────────────────────────────────────────── */}
        <section
          className="py-20 bg-card border-y border-border/20"
          aria-labelledby="arrivals-heading"
        >
          <div className="container mx-auto px-6 md:px-12">
            <FadeIn className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-foreground/50 mb-2" aria-hidden="true">Just In</p>
                <h2 id="arrivals-heading" className="font-heading text-3xl md:text-4xl text-foreground">New Arrivals</h2>
              </div>
              <Link
                to="/shop"
                className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors border-b border-foreground/30 pb-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                aria-label="View all new arrivals"
              >
                View all <ArrowRight size={12} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </FadeIn>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6" role="list" aria-label="New arrivals">
              {[
                { slot: 'pages/home/featured-card-1', name: 'Washed Silk Blouse', price: '£195' },
                { slot: 'pages/home/featured-card-2', name: 'Terracotta Wrap Skirt', price: '£165' },
                { slot: 'pages/home/featured-card-3', name: 'Organic Knit Cardigan', price: '£245' },
                { slot: 'pages/home/featured-large', name: 'The Elara Linen Dress', price: '£285' },
              ].map((item, i) => (
                <div key={item.name} role="listitem">
                  <FadeIn delay={i * 0.1}>
                    <ProductCard
                      slot={item.slot}
                      name={item.name}
                      price={item.price}
                      className="h-[280px] md:h-[360px]"
                    />
                  </FadeIn>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── NEWSLETTER ───────────────────────────────────────────────────── */}
        <section
          className="py-24 container mx-auto px-6 md:px-12 max-w-2xl text-center"
          aria-labelledby="newsletter-heading"
        >
          <FadeIn>
            <p className="text-xs tracking-[0.2em] uppercase text-foreground/50 mb-3" aria-hidden="true">Stay close</p>
            <h2 id="newsletter-heading" className="font-heading text-4xl md:text-5xl text-foreground mb-4">
              The Elara Edit
            </h2>
            <p className="text-foreground/65 text-sm leading-relaxed mb-10 max-w-md mx-auto">
              New arrivals, behind-the-scenes from our ateliers, and notes on living more intentionally. No noise — just what matters.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto border border-border"
              aria-label="Newsletter sign-up"
              noValidate
            >
              {/* Visible label — sr-only keeps it accessible without disrupting layout */}
              <label htmlFor={emailId} className="sr-only">
                Email address
              </label>
              <input
                id={emailId}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Your email address"
                required
                aria-required="true"
                aria-describedby="newsletter-note"
                className="flex-1 bg-transparent px-5 py-3.5 text-sm text-foreground placeholder:text-foreground/45 outline-none border-r-0 sm:border-r border-border focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
              />
              <button
                type="submit"
                className="bg-primary text-white text-xs tracking-[0.15em] uppercase px-7 py-3.5 hover:bg-primary/90 transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Subscribe
              </button>
            </form>
            <p id="newsletter-note" className="text-xs text-foreground/50 mt-4 tracking-wide">
              Unsubscribe at any time. We respect your inbox.
            </p>
          </FadeIn>
        </section>

      </main>
    </>
  );
}
