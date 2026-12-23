import Image from "next/image";
import Link from "next/link";

import SitePage from "@/app/_components/site-page";
import { GLOBEPEDIA, localizedPath, type Locale } from "@/app/links";
import { DISCOVERY_COPY, TOPICS, TOPIC_IDS, applicationSchema, screenPath, topicPath, type TopicId } from "@/app/globepedia-discovery";
import { SITE_COPY } from "@/app/site-copy";

import "@/app/globepedia.css";

function DownloadLinks({ locale, topic }: { locale: Locale; topic?: TopicId }) {
  const labels = SITE_COPY[locale].globepedia;
  const stores = GLOBEPEDIA.storeLinks[locale];
  const playUrl = new URL(stores.google);
  playUrl.searchParams.set("utm_source", "grittyworld_website");
  playUrl.searchParams.set("utm_medium", "organic_web");
  playUrl.searchParams.set("utm_campaign", `globepedia_${topic ?? "overview"}_${locale}`);

  return (
    <div className="gp-downloads">
      <a className="gp-store gp-store-primary" href={stores.apple}>{labels.appStore}<span aria-hidden="true">↗</span></a>
      <a className="gp-store" href={playUrl.href}>{labels.googlePlay}<span aria-hidden="true">↗</span></a>
    </div>
  );
}

function ScreenImage({ locale, screen, alt, featured = false }: {
  locale: Locale;
  screen: Parameters<typeof screenPath>[1];
  alt: string;
  featured?: boolean;
}) {
  return (
    <Image
      className="gp-screen"
      src={screenPath(locale, screen)}
      alt={alt}
      width={720}
      height={1564}
      sizes="(max-width: 550px) 55vw, (max-width: 900px) 32vw, 285px"
      loading={featured ? "eager" : "lazy"}
      fetchPriority={featured ? "high" : undefined}
    />
  );
}

function TopicCards({ locale, exclude }: { locale: Locale; exclude?: TopicId }) {
  const copy = DISCOVERY_COPY[locale];
  return (
    <div className="gp-topics">
      {TOPIC_IDS.filter((id) => id !== exclude).map((id) => {
        const topic = TOPICS[locale][id];
        return (
          <Link className={`gp-topic-card gp-topic-${id}`} key={id} href={localizedPath(locale, topicPath(id))}>
            <div className="gp-topic-visual">
              <ScreenImage locale={locale} screen={topic.screen} alt={topic.alt} />
            </div>
            <div className="gp-topic-copy">
              <h3>{topic.shortTitle}</h3>
              <p>{topic.summary}</p>
              <span className="gp-link-label">{copy.learnMore} <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function DownloadPanel({ locale, topic }: { locale: Locale; topic?: TopicId }) {
  const copy = DISCOVERY_COPY[locale];
  return (
    <section className="gp-final" aria-labelledby="gp-download-heading">
      <Image className="gp-app-icon" src="/globepedia/icon.webp" alt="" width={512} height={512} />
      <div>
        <h2 id="gp-download-heading">{copy.finalHeading}</h2>
        <p>{copy.finalText}</p>
        <DownloadLinks locale={locale} topic={topic} />
      </div>
    </section>
  );
}

export function GlobepediaLanding({ locale }: { locale: Locale }) {
  const copy = DISCOVERY_COPY[locale];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(applicationSchema(locale)).replace(/</g, "\\u003c") }} />
      <section className="gp-hero" aria-labelledby="gp-main-heading">
        <div className="gp-hero-copy">
          <div className="gp-brand"><Image className="gp-app-icon" src="/globepedia/icon.webp" width={512} height={512} alt="" /><span className="gp-brand-name">{locale === "ko" ? "글로브피디아" : "Globepedia"}{locale === "ko" && <span lang="en">Globepedia</span>}</span></div>
          <h1 className="gp-display" id="gp-main-heading">{copy.headline}</h1>
          <p className="gp-intro">{copy.intro}</p>
          <DownloadLinks locale={locale} />
          <p className="gp-platform">{copy.platformNote}</p>
        </div>
        <div className="gp-hero-visual">
          <div className="gp-orbit" aria-hidden="true" />
          <div className="gp-hero-sky"><ScreenImage locale={locale} screen="sky" alt={TOPICS[locale].constellations.alt} /></div>
          <div className="gp-hero-globe"><ScreenImage locale={locale} screen="globe" alt={copy.globeAlt} featured /></div>
        </div>
      </section>
      <dl className="gp-facts">
        {copy.facts.map(([number, label]) => <div key={label}><dt>{label}</dt><dd>{number}</dd></div>)}
      </dl>
      <section className="gp-feature-section" aria-labelledby="gp-features-heading">
        <h2 id="gp-features-heading" className="gp-section-heading">{copy.featuresHeading}</h2>
        <TopicCards locale={locale} />
      </section>
      <section className="gp-collection">
        <div className="gp-collection-visual"><ScreenImage locale={locale} screen="passport" alt={copy.passportAlt} /></div>
        <div>
          <h2 className="gp-section-heading">{copy.collectionHeading}</h2>
          <p>{copy.collectionText}</p>
          <Link className="gp-text-link" href={localizedPath(locale, topicPath("world-map"))}>{TOPICS[locale]["world-map"].shortTitle} →</Link>
        </div>
      </section>
      <section className="gp-faq" aria-labelledby="gp-faq-heading">
        <h2 className="gp-section-heading" id="gp-faq-heading">{copy.faqHeading}</h2>
        {copy.faq.map(([question, answer]) => <div className="gp-faq-item" key={question}><h3>{question}</h3><p>{answer}</p></div>)}
      </section>
      <DownloadPanel locale={locale} />
    </>
  );
}

function HistoryPreviews({ locale }: { locale: Locale }) {
  const copy = DISCOVERY_COPY[locale];
  return (
    <section className="gp-history-preview" aria-labelledby="gp-history-preview-heading">
      <h2 className="gp-section-heading" id="gp-history-preview-heading">{copy.historyPacks}</h2>
      <div className="gp-history-grid">
        <figure><ScreenImage locale={locale} screen="napoleon" alt={TOPICS[locale].history.alt} /><figcaption><strong>{copy.napoleonTitle}</strong><span>{copy.napoleonCaption}</span></figcaption></figure>
        <figure><ScreenImage locale={locale} screen="darwin" alt={copy.darwinCaption} /><figcaption><strong>{copy.darwinTitle}</strong><span>{copy.darwinCaption}</span></figcaption></figure>
      </div>
    </section>
  );
}

export function GlobepediaTopicView({ locale, topic }: { locale: Locale; topic: TopicId }) {
  const copy = DISCOVERY_COPY[locale];
  const content = TOPICS[locale][topic];
  return (
    <SitePage locale={locale} path={topicPath(topic)}>
      <article className="gp-page gp-topic-page">
        <Link href={localizedPath(locale, GLOBEPEDIA.path)} className="backlink">← {copy.backToApp}</Link>
        <section className={`gp-topic-hero gp-topic-${topic}`} aria-labelledby="gp-topic-heading">
          <div className="gp-topic-hero-copy">
            <div className="gp-brand"><Image className="gp-app-icon" src="/globepedia/icon.webp" alt="" width={512} height={512} /><span>Globepedia</span></div>
            <h1 id="gp-topic-heading">{content.heading}</h1>
            <p className="gp-intro">{content.description}</p>
            <DownloadLinks locale={locale} topic={topic} />
            <p className="gp-platform">{copy.platformNote}</p>
          </div>
          <div className="gp-topic-hero-screen"><ScreenImage locale={locale} screen={content.screen} alt={content.alt} featured /></div>
        </section>
        <div className="gp-article-body">
          {content.sections.map(([title, detail]) => <section key={title}><h2>{title}</h2><p>{detail}</p></section>)}
        </div>
        {topic === "history" && <HistoryPreviews locale={locale} />}
        {content.questions && (
          <section className="gp-examples" aria-labelledby="gp-examples-heading">
            <h2 className="gp-section-heading" id="gp-examples-heading">{copy.examplesHeading}</h2>
            <p>{copy.examplesIntro}</p>
            {content.questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </section>
        )}
        {content.sources && (
          <section className="gp-sources" aria-labelledby="gp-sources-heading">
            <h2 id="gp-sources-heading">{copy.sourcesHeading}</h2>
            <ul>{content.sources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
          </section>
        )}
        <DownloadPanel locale={locale} topic={topic} />
        <section className="gp-feature-section" aria-labelledby="gp-more-heading">
          <h2 id="gp-more-heading" className="gp-section-heading">{copy.moreTopics}</h2>
          <TopicCards locale={locale} exclude={topic} />
        </section>
        <p className="gp-topic-policy"><Link href={localizedPath(locale, GLOBEPEDIA.privacyPath)}>{SITE_COPY[locale].privacy}</Link></p>
      </article>
    </SitePage>
  );
}
