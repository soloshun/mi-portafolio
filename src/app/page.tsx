import Image from "next/image";
import Link from "next/link";
import { DeepField } from "@/components/DeepField";
import {
  certifications,
  coauthored,
  paper,
  site,
  talks,
  work,
  writing,
  type Row,
} from "@/content/site";
import { Facts } from "@/components/Facts";
import { profile } from "@/content/seo";
import { favourites, widths } from "@/content/gallery";
import portrait from "../../public/img/solomon-cutout.png";

/** A link that leaves the site. It opens in a new tab, so this page stays put. */
function Out({ children, ...link }: React.ComponentProps<"a">) {
  return (
    <a target="_blank" rel="noopener" {...link}>
      {children}
      <span className="unseen"> (opens in a new tab)</span>
    </a>
  );
}

function Rows({ items }: { items: Row[] }) {
  return (
    <ul className="rows">
      {items.map((item) => {
        const Go = item.href.startsWith("/") ? Link : Out;
        return (
          <li key={item.title}>
            <Go href={item.href}>
              <span className="row-title">{item.title}</span>
              <span className="row-when">{item.when}</span>
              {item.note ? <span className="row-note">{item.note}</span> : null}
            </Go>
          </li>
        );
      })}
    </ul>
  );
}

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <DeepField />
        <Image
          className="figure"
          src={portrait}
          alt="Solomon Eshun, mid-sentence, giving a talk"
          sizes="(max-width: 800px) 720px, 960px"
          priority
        />
        <div className="wrap hero-words">
          <h1>
            In search of <span>the unknown</span>
            <span className="point">.</span>
          </h1>
          <p className="lead">
            I&rsquo;m Solomon Eshun, founder of{" "}
            <Out href="https://www.deepfield.africa/">Deepfield</Out>. I work in data, science and
            AI, and study why systems fail.
          </p>
        </div>
      </section>

      <section className="wrap statement" id="deepfield">
        <h2>Deepfield is a data and AI infrastructure company.</h2>
        <div>
          <p>
            The name comes from the Hubble Deep Field. In 1995 the telescope looked for
            ten days at a patch of sky nobody had studied, and found about 3,000
            galaxies. I think Africa&rsquo;s data is like that.
          </p>
          <Out className="more" href="https://www.deepfield.africa/">
            deepfield.africa
          </Out>
        </div>
      </section>

      <section className="wrap block" id="work">
        <h2 data-code="while (true)">Work</h2>
        <div>
          <Rows items={work} />
          <p className="aside">
            Databricks certified professional in{" "}
            <Out href={certifications[0].href}>{certifications[0].label}</Out> and{" "}
            <Out href={certifications[1].href}>{certifications[1].label}</Out>. The rest is in
            my <Out href={site.cv}>CV</Out>.
          </p>
        </div>
      </section>

      <section className="wrap block" id="research">
        <h2 data-code="try / catch">Research</h2>
        <div>
          <Rows items={[paper]} />
          <p className="aside">
            Co-author of four preprints on Moremi Bio, an AI agent for biology:{" "}
            {coauthored.map((c, i) => (
              <span key={c.href}>
                {i === 0 ? "" : i === coauthored.length - 1 ? " and " : ", "}
                <Out href={c.href}>{c.label}</Out>
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      <section className="wrap block" id="writing">
        <h2 data-code="// comments">Writing</h2>
        <div>
          <Rows items={writing} />
          <p className="aside">
            More from <Out href="https://www.deepfield.africa/research/">Deepfield</Out> and{" "}
            <Out href="https://lumis.qadimlabs.com/blog">Lumis</Out>.
          </p>
        </div>
      </section>

      <section className="wrap block" id="talks">
        <h2 data-code={'print("hi")'}>Talks</h2>
        <div>
          <Rows items={talks.slice(0, 3)} />
          <details className="aside">
            <summary>More talks and teaching</summary>
            <Rows items={talks.slice(3)} />
          </details>
        </div>
      </section>

      <section className="wrap photos" id="photos">
        <h2 className="photos-title" lang="es">
          Galería<span className="point">.</span> <sub>andanzas</sub>
        </h2>
        <Link className="wall strip" href="/gallery" aria-label="See all photos, year by year">
          {favourites.map((photo) => (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.caption}
              width={photo.width}
              height={photo.height}
              style={{ "--ratio": photo.width / photo.height } as React.CSSProperties}
              sizes={widths(photo, 170, 260, 260)}
            />
          ))}
        </Link>
        <p className="photos-more">
          <Link href="/gallery">My journey in photos, year by year</Link>
        </p>
      </section>

      <footer className="closing" id="contact">
        <DeepField bright />
        <div className="wrap">
          <p className="closing-line">At the edge of what is possible.</p>
          <p className="emails">
            <a href={`mailto:${site.email}`}>{site.email}</a>&nbsp;
            <code aria-hidden>||</code>
            <span className="unseen">or</span>{" "}
            <a href={`mailto:${site.gmail}`}>{site.gmail}</a>
          </p>
          <ul className="links">
            {site.links.map((l) => (
              <li key={l.href}>
                <Out href={l.href}>{l.label}</Out>
              </li>
            ))}
            <li>
              <Out href={site.cv}>CV</Out>
            </li>
            <li>
              <Link href="/gallery" lang="es">Galería</Link>
            </li>
          </ul>
        </div>
      </footer>
      <Facts graph={profile} />
    </main>
  );
}
