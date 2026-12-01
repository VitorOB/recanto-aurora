import { Link } from "react-router";
import { navCta, pages } from "../content/siteConfig";
import { btn } from "../components/buttons";
import { PageHero } from "../components/PageHero";

const page = pages.notFound;

export default function NotFound() {
  return (
    <PageHero hero={page.hero}>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className={btn.champagne}>
          {page.homeCta}
        </Link>
        <Link to={navCta.to} className={btn.outlineLight}>
          {navCta.label}
        </Link>
      </div>
    </PageHero>
  );
}
