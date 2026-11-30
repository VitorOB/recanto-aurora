import { nav, pages, photos } from "../content/siteConfig";
import { FinalCta } from "../components/Blocks";
import { Gallery } from "../components/Gallery";
import { PageHero } from "../components/PageHero";

const page = pages.galeria;

export default function Galeria() {
  return (
    <>
      <PageHero hero={page.hero} crumb={nav[2].label} />
      <section className="py-14 md:py-20" aria-label={page.hero.eyebrow}>
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Gallery photos={photos} filters />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
