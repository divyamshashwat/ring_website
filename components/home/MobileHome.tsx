'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { TransitionLink } from '@/components/layout/PageTransition';
import ProductImage from '@/components/product/ProductImage';
import { CRAFT_STOPS } from '@/components/sections/Craftsmanship';
import Heritage from '@/components/sections/Heritage';
import JournalTeaser from '@/components/sections/JournalTeaser';
import Trust from '@/components/sections/Trust';
import { MaskedLines, Reveal } from '@/components/ui/Reveal';
import { gemstones, NAVRATNA_ORDER } from '@/lib/data/gemstones';
import { formatPrice } from '@/lib/data/pricing';
import { products } from '@/lib/data/products';
import { useUI } from '@/lib/store/ui';
import styles from './MobileHome.module.css';

const hero = products.find((p) => p.slug === 'heera-ring')!;
const create = products.find((p) => p.slug === 'moonga-ring')!;
const stones = [...NAVRATNA_ORDER.map((s) => gemstones.find((g) => g.slug === s)!), ...gemstones.filter((g) => g.group === 'uparatna')];
const pieces = products.filter((p) => p.type === 'ring').concat(products.filter((p) => p.type !== 'ring'));

/** A cut stone drawn in CSS: light from the upper left, the stone's own colour, a soft shadow below. */
function Gem({ color }: { color: string }) {
  return <span className={styles.gem} style={{ ['--gem' as string]: color }} aria-hidden="true" />;
}

/**
 * The home page on phones: the same story as the 3D home page, told with
 * photographs of the pieces and swipeable rows instead of WebGL, so it is fast,
 * light on memory and comfortable in one hand.
 */
export default function MobileHome() {
  const setSceneReady = useUI((s) => s.setSceneReady);
  // nothing to prepare: the loading screen can go as soon as the page is up
  useEffect(() => {
    if (window.matchMedia('(max-width: 819px)').matches) setSceneReady();
  }, [setSceneReady]);

  return (
    <div className={styles.home}>
      {/* 1 — the piece */}
      <section className={styles.hero} aria-labelledby="m-hero-title">
        <MaskedLines as="h1" className={styles.heroTitle} immediate delay={0.25} lines={['Worn with', <em key="e">intention.</em>]} />
        <span id="m-hero-title" className="visually-hidden">
          Worn with intention
        </span>
        <div className={styles.heroImage}>
          <Image src="/images/home/hero-diamond-1-5ct.webp" alt={`${hero.name}: a 1.5 ct natural diamond, bezel-set in white gold`} width={1200} height={1200} priority sizes="100vw" />
        </div>
        <p className={styles.heroCopy}>Rare natural gemstones, individually selected and set into finely crafted jewellery inspired by the traditional wisdom of Indian astrology.</p>
        <div className={styles.actions}>
          <TransitionLink href="/collections" className="btn btn--solid btn--block">
            Discover the collection
          </TransitionLink>
          <TransitionLink href="/find-your-stone" className="btn btn--block">
            Find your stone
          </TransitionLink>
        </div>
        <ul className={styles.facts}>
          <li>Natural, certified stones</li>
          <li>Handcrafted in India</li>
          <li>Made to order</li>
        </ul>
      </section>

      {/* 2 — the nine stones */}
      <section className={styles.section} aria-labelledby="m-stones-title">
        <div className={styles.head}>
          <h2 id="m-stones-title" className={styles.title}>
            Nine stones.
            <br />
            <em>Nine celestial bodies.</em>
          </h2>
          <p className={styles.lead}>In Vedic tradition each of the nine grahas has its stone: the Navratna. Swipe to meet them.</p>
        </div>
        <ul className={styles.rail} aria-label="Gemstones">
          {stones.map((g) => (
            <li key={g.slug} className={styles.stoneCard}>
              <TransitionLink href={`/gemstones/${g.slug}`}>
                <Gem color={g.swatch} />
                <span className={styles.stoneName}>{g.name}</span>
                <span className={styles.stoneMeta}>{g.englishName}</span>
                <span className={styles.stonePlanet}>{g.planet.name}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>
        <div className={styles.more}>
          <TransitionLink href="/gemstones" className="link">
            All gemstones
          </TransitionLink>
        </div>
      </section>

      {/* 3 — the finder */}
      <section className={styles.finder} aria-labelledby="m-finder-title">
        <p className={styles.finderLabel}>A first indication</p>
        <h2 id="m-finder-title" className={styles.finderTitle}>
          Which stone is yours?
        </h2>
        <p className={styles.finderCopy}>Your date of birth and what you hope for. Under a minute, drawn from the traditional association between your Sun sign and its ruling planet.</p>
        <TransitionLink href="/find-your-stone" className={`btn btn--block ${styles.finderBtn}`}>
          Find your stone
        </TransitionLink>
      </section>

      {/* 4 — the collection */}
      <section className={styles.section} aria-labelledby="m-collection-title">
        <div className={styles.head}>
          <h2 id="m-collection-title" className={styles.title}>
            One stone,
            <br />
            <em>one setting.</em>
          </h2>
          <p className={styles.lead}>Every piece is made around a single natural stone, chosen for it and documented with it.</p>
        </div>
        <ul className={styles.rail} aria-label="The collection">
          {pieces.map((p) => (
            <li key={p.slug} className={styles.pieceCard}>
              <TransitionLink href={`/products/${p.slug}`}>
                <span className={styles.pieceImage}>
                  <ProductImage product={p} sizes="70vw" />
                </span>
                <span className={styles.pieceName}>{p.name}</span>
                <span className={styles.pieceMeta}>
                  {p.subtitle} · {formatPrice(p.price)}
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>
        <div className={styles.more}>
          <TransitionLink href="/collections" className="link">
            View the collection
          </TransitionLink>
        </div>
      </section>

      {/* 5 — create your own */}
      <section className={styles.create} aria-labelledby="m-create-title">
        <div className={styles.createImage}>
          <ProductImage product={create} sizes="100vw" />
        </div>
        <h2 id="m-create-title" className={styles.title}>
          Create <em>your own.</em>
        </h2>
        <ol className={styles.steps}>
          <li>
            <span>01</span>Choose the stone
          </li>
          <li>
            <span>02</span>Yellow, rose or white gold
          </li>
          <li>
            <span>03</span>Classic, minimal, heritage or contemporary
          </li>
          <li>
            <span>04</span>Your size, made to order
          </li>
        </ol>
        <TransitionLink href="/configure" className="btn btn--solid btn--block">
          Create your ring
        </TransitionLink>
      </section>

      {/* 6 — the craft */}
      <section className={styles.section} aria-labelledby="m-craft-title">
        <div className={styles.head}>
          <h2 id="m-craft-title" className={styles.title}>
            Crafted down to
            <br />
            <em>the smallest detail.</em>
          </h2>
        </div>
        <ol className={styles.craft}>
          {CRAFT_STOPS.slice(1).map((s, i) => (
            <Reveal as="li" key={s.title} className={styles.craftRow}>
              <span className={styles.craftNo}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className={styles.more}>
          <TransitionLink href="/craftsmanship" className="link">
            How a piece is made
          </TransitionLink>
        </div>
      </section>

      <Heritage />
      <Trust />
      <JournalTeaser />
    </div>
  );
}
