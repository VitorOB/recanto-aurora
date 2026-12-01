import { nav, pages, photos } from "../content/siteConfig";
import { FinalCta } from "../components/Blocks";
import { Gallery } from "../components/Gallery";
import { PageHero } from "../components/PageHero";

const page = pages.galeria;

export default function Galeria() {
  return (
    <>
      <PageHero hero={page.hero} crumb={nav[2].label} />
      <section className="py-20 lg:py-32" aria-label={page.hero.eyebrow}>
        <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
          <Gallery photos={photos} filters label={page.hero.title} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
