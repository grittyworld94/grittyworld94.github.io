import Image from "next/image";
import Link from "next/link";

import SitePage from "@/app/_components/site-page";
import { topicPath } from "@/app/globepedia-discovery";
import { CONTACT_EMAIL, SITE_URL, WORK_KINDS, WORKS, localizedPath, playStoreUrl, type Locale, type Work } from "@/app/links";
import { SITE_COPY, STUDIO_UPDATES } from "@/app/site-copy";

import "@/app/studio.css";

function WorkCard({ work, locale, placement, featured = false }: {
  work: Work;
  locale: Locale;
  placement: "home" | "works";
  featured?: boolean;
}) {
  const copy = SITE_COPY[locale];
  const product = copy[work.id];
  const path = localizedPath(locale, work.path);

  return (
    <article className="work-card" data-work={work.id}>
      <div className="work-card-copy">
        <div className="work-identity">
          <Image className="work-icon" src={work.icon} alt="" width={512} height={512} />
          <div>
            <h3><Link href={path}>{product.name}</Link></h3>
            <p>{product.category} <span aria-hidden="true">·</span> {work.platforms}</p>
          </div>
        </div>
        <p className="work-headline">{product.headline}</p>
        <p className="work-description">{product.summary}</p>
        <Link className="work-more" href={path}>
          {copy.viewProject} <span aria-hidden="true">↗</span>
          <span className="sr-only"> · {product.name}</span>
        </Link>
        <div className="work-downloads">
          {work.stores.map((store) => (
            <a
              key={store.label}
              href={store.trackPlayCampaign ? playStoreUrl(store.urls[locale], `${work.id}_${placement}_${locale}`) : store.urls[locale]}
              className="work-store"
              aria-label={`${product.name} · ${store.label}`}
            >
              {store.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
      <div className={`work-art work-art--${work.preview.layout}`}>
        {work.preview.images.map((image, index) => (
          <Image
            key={image.src[locale]}
            className="work-preview"
            src={image.src[locale]}
            alt={image.alt[locale]}
            width={image.width}
            height={image.height}
            sizes="(max-width: 640px) 48vw, (max-width: 1000px) 24vw, 260px"
            loading={featured && index === 0 ? "eager" : "lazy"}
            fetchPriority={featured && index === 0 ? "high" : undefined}
          />
        ))}
      </div>
    </article>
  );
}

export function HomeView({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];
  const featuredWorks = WORKS.slice(0, 3);
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#studio`,
    name: "grittyworld",
    alternateName: "그릿한세상",
    url: SITE_URL,
    email: CONTACT_EMAIL,
    description: copy.about,
  };

  return (
    <SitePage locale={locale} path="/" theme="studio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <section className="studio-hero" aria-labelledby="studio-hero-title">
        <h1 id="studio-hero-title">{copy.tagline}</h1>
        <p>{copy.about}</p>
        <div className="studio-actions">
          <Link className="studio-button studio-button-primary" href="#apps">{copy.browseWorks} <span aria-hidden="true">↗</span></Link>
          <Link className="studio-button" href="#studio">{copy.aboutStudio}</Link>
        </div>
      </section>
      <section className="studio-section" id="apps" aria-labelledby="featured-title">
        <div className="studio-section-heading">
          <h2 id="featured-title">{copy.featuredWorks}</h2>
          <Link className="studio-text-link" href={localizedPath(locale, "/works/")}>{copy.allWorks} <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="work-grid">
          {featuredWorks.map((work, index) => <WorkCard key={work.id} work={work} locale={locale} placement="home" featured={index === 0} />)}
        </div>
      </section>
      <section className="studio-section" id="updates" aria-labelledby="updates-title">
        <div className="studio-section-heading"><h2 id="updates-title">{copy.news}</h2></div>
        <div className="studio-updates">
          {STUDIO_UPDATES.map((update) => (
            <Link className="studio-news-card" key={update.version} href={localizedPath(locale, topicPath(update.topic))}>
              <p className="studio-version" translate="no">Globepedia {update.version}</p>
              <h3>{update[locale].title}</h3>
              <p>{update[locale].description}</p>
              <span className="studio-news-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="studio-about" id="studio" aria-labelledby="about-title">
        <div>
          <p className="studio-label">grittyworld</p>
          <h2 id="about-title">{copy.studioHeading}</h2>
        </div>
        <p>{copy.studioDescription}</p>
      </section>
      <section className="studio-support" id="support" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">{copy.support}</h2>
          <p>{copy.supportIntro}</p>
        </div>
        <div className="studio-support-links">
          <a href={`mailto:${CONTACT_EMAIL}`}>{copy.email} <span aria-hidden="true">↗</span></a>
          <Link href={localizedPath(locale, "/privacy/")}>{copy.privacy} <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </SitePage>
  );
}

export function WorksView({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];
  const groups = WORK_KINDS.map((kind) => ({
    kind,
    works: WORKS.filter((work) => work.kind === kind),
  })).filter(({ works }) => works.length > 0);

  return (
    <SitePage locale={locale} path="/works/" theme="studio">
      <section className="works-heading">
        <h1>{copy.allWorks}</h1>
        <p>{copy.worksIntro}</p>
      </section>
      {groups.length > 1 && (
        <nav className="work-categories" aria-label={copy.works}>
          {groups.map(({ kind }) => <a key={kind} href={`#${kind}s`}>{kind === "app" ? copy.apps : copy.games}</a>)}
        </nav>
      )}
      {groups.map(({ kind, works }) => (
        <section key={kind} className="works-group" id={`${kind}s`} aria-labelledby={`${kind}s-title`}>
          <div className="studio-section-heading">
            <h2 id={`${kind}s-title`}>{kind === "app" ? copy.apps : copy.games}</h2>
          </div>
          <div className="work-grid">
            {works.map((work) => <WorkCard key={work.id} work={work} locale={locale} placement="works" />)}
          </div>
        </section>
      ))}
    </SitePage>
  );
}
