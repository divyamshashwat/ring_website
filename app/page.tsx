import Configurator from '@/components/configurator/Configurator';
import FindYourStone from '@/components/finder/FindYourStone';
import MobileHome from '@/components/home/MobileHome';
import ResponsiveHome from '@/components/home/ResponsiveHome';
import Collection from '@/components/sections/Collection';
import Constellation from '@/components/sections/Constellation';
import Craftsmanship from '@/components/sections/Craftsmanship';
import Hero from '@/components/sections/Hero';
import Heritage from '@/components/sections/Heritage';
import JournalTeaser from '@/components/sections/JournalTeaser';
import Trust from '@/components/sections/Trust';

/** Phones get their own home page without 3D; larger screens the full 3D one. */
export default function HomePage() {
  return (
    <ResponsiveHome
      mobile={<MobileHome />}
      desktop={
        <>
          <Hero />
          <Constellation />
          <FindYourStone />
          <Configurator />
          <Craftsmanship />
          <Heritage />
          <Collection />
          <Trust />
          <JournalTeaser />
        </>
      }
    />
  );
}
