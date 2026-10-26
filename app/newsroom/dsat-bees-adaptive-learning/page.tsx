import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CtaSection from '@/components/CtaSection';
import Footer from '@/components/Footer';
import { DSAT_BEES_CASE_STUDY as study } from '@/lib/dsat-bees';
import content from '@/lib/dsat-bees-content.json';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: `${study.title} • Artifex Labs`,
  description: study.description,
  alternates: { canonical: study.href },
  openGraph: {
    title: study.title,
    description: study.description,
    url: study.href,
    type: 'article',
    images: ['/artifex-meta.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: study.title,
    description: study.description,
    images: ['/artifex-meta.png'],
  },
};

function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**')
      ? <strong key={index}>{part.slice(2, -2)}</strong>
      : part,
  );
}

function sectionId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function DsatBeesCaseStudy() {
  return (
    <div className={styles.page}>
      <main>
        <header className={styles.hero}>
          <div className={styles.container}>
            <Link href="/newsroom" className={styles.back}>← Back to newsroom</Link>
            <div className={styles.tags}><span>Case Study</span><span>Education / Applied AI</span></div>
            <div className={styles.heroGrid}>
              <div>
                <h1>{study.title}</h1>
                <p className={styles.subtitle}>{study.description}</p>
              </div>
              <div className={styles.client}>
                <Image src={study.img} alt="DSAT Bees" width={439} height={239} priority />
                <p>Personalised preparation.<br />Student-led progression.</p>
              </div>
            </div>
          </div>
        </header>

        <section className={`articles ${styles.articleSection}`} aria-label="Full case study">
          <div className={`${styles.container} ${styles.articleGrid}`}>
            <aside className={styles.sidebar}>
              <p className={styles.label}>In this case study</p>
              <nav aria-label="Case study contents">
                <ol className={styles.contents}>
                  {content.filter((block) => block.startsWith('## ')).map((block) => (
                    <li key={block}>
                      <a href={`#${sectionId(block.slice(3))}`}>{block.slice(3)}</a>
                    </li>
                  ))}
                </ol>
              </nav>
              <dl>
                <dt>Client</dt><dd>DSAT Bees</dd>
                <dt>Industry</dt><dd>Education technology</dd>
                <dt>Focus</dt><dd>AI-powered adaptive learning</dd>
              </dl>
            </aside>
            <article className={styles.body}>
              {content.map((block, index) => {
                if (block.startsWith('## ')) {
                  const heading = block.slice(3);
                  return <h2 id={sectionId(heading)} key={index}>{heading}</h2>;
                }
                if (/^\*\*\d\./.test(block)) {
                  return <h3 key={index}>{block.slice(2, -2)}</h3>;
                }
                if (/^\*\*About .+\*\*$/.test(block)) {
                  return <h2 key={index}>{block.slice(2, -2)}</h2>;
                }
                if (block.startsWith('- ')) {
                  return <ul key={index}>{block.split(/\r?\n/).map((item) => <li key={item}>{inline(item.slice(2))}</li>)}</ul>;
                }
                if (block.startsWith('*') && !block.startsWith('**') && block.endsWith('*')) {
                  return <p className={styles.note} key={index}><em>{inline(block.slice(1, -1))}</em></p>;
                }
                return <p key={index}>{inline(block)}</p>;
              })}
              <Link href="/newsroom" className={styles.bottomLink}>← Explore the newsroom</Link>
            </article>
          </div>
        </section>
      </main>
      <div data-section="light" className="light--theme">
        <CtaSection />
        <Footer />
      </div>
    </div>
  );
}
