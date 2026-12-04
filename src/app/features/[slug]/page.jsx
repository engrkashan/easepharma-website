import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../../components/Nav";
import Closing from "../../../components/Closing";
import JsonLd from "../../../components/JsonLd";
import { featureDetails, getFeatureBySlug } from "../../../data/features";
import { buildMetadata, breadcrumbJsonLd } from "../../../lib/seo";

export function generateStaticParams() {
  return featureDetails.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const feature = getFeatureBySlug(slug);
  if (!feature) return {};
  return buildMetadata({
    title: feature.name,
    description: feature.summary,
    path: `/features/${feature.slug}`,
  });
}

export default async function FeatureDetailPage({ params }) {
  const { slug } = await params;
  const feature = getFeatureBySlug(slug);
  if (!feature) notFound();

  const otherFeatures = featureDetails
    .filter((f) => f.slug !== feature.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: feature.name, path: `/features/${feature.slug}` },
        ])}
      />
      <Nav />
      <main id="main">
        <section
          className="hero-bg"
          style={{ paddingTop: 136, paddingBottom: 88, color: "#fff" }}
        >
          <div className="wrap">
            <nav
              aria-label="Breadcrumb"
              style={{
                marginBottom: 24,
                fontSize: "13.5px",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              <Link
                href="/"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                Home
              </Link>
              {" / "}
              <Link
                href="/features"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                Features
              </Link>
              {" / "}
              <span style={{ color: "#fff", fontWeight: 600 }}>
                {feature.name}
              </span>
            </nav>

            <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
              <div>
                <span className="chip-ox" style={{ marginBottom: 18 }}>
                  {feature.category}
                </span>
                <h1
                  className="h2"
                  style={{ color: "#fff", fontSize: "clamp(34px, 5vw, 56px)" }}
                >
                  {feature.headline}
                </h1>
                <p className="lede lede-dark" style={{ marginTop: 18 }}>
                  {feature.summary}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 12,
                    marginTop: 32,
                  }}
                >
                  <Link href="/contact" className="btn btn-primary">
                    Book a live demo
                  </Link>
                  <Link href="/pricing" className="btn btn-ghost-white">
                    See pricing
                  </Link>
                </div>
              </div>

              <div className="media-frame screen-frame bg-[#0f011a]">
                <img
                  src={feature.media}
                  alt={feature.mediaAlt}
                  className="w-full block"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section section-white">
          <div className="wrap">
            <h2
              className="h2"
              style={{ color: "var(--color-aub)", marginBottom: 40 }}
            >
              Key capabilities
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {feature.highlights.map((item) => (
                <div key={item.title} className="card-light">
                  <h3
                    style={{
                      fontSize: "19px",
                      fontWeight: 700,
                      color: "var(--color-aub)",
                      marginBottom: 8,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "15px",
                      color: "var(--color-muted)",
                      lineHeight: 1.65,
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-ice">
          <div className="wrap">
            <h2
              className="h2"
              style={{ color: "var(--color-aub)", marginBottom: 32 }}
            >
              Technical specifications
            </h2>
            <div
              className="card-light"
              style={{ padding: 0, overflow: "hidden" }}
            >
              {feature.specs.map(([label, value], idx) => (
                <div
                  key={label}
                  style={{
                    display: "grid",
                    gap: 12,
                    padding: "20px 28px",
                    borderTop:
                      idx === 0 ? "none" : "1px solid var(--color-line)",
                  }}
                  className="md:grid-cols-[240px_1fr]"
                >
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      color: "var(--color-aub)",
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{ fontSize: "15px", color: "var(--color-muted)" }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 64 }}>
              <h2
                className="h3"
                style={{ color: "var(--color-aub)", marginBottom: 24 }}
              >
                More Ease Pharma modules
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {otherFeatures.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/features/${other.slug}`}
                    className="card-light no-underline"
                  >
                    <div
                      style={{
                        fontSize: "11.5px",
                        fontWeight: 700,
                        color: "var(--color-ox)",
                        textTransform: "uppercase",
                        marginBottom: 8,
                      }}
                    >
                      {other.category}
                    </div>
                    <div
                      style={{
                        fontSize: "18px",
                        fontWeight: 700,
                        color: "var(--color-aub)",
                        marginBottom: 8,
                      }}
                    >
                      {other.name}
                    </div>
                    <div
                      style={{ fontSize: "14px", color: "var(--color-muted)" }}
                    >
                      {other.headline}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Closing />
      </main>
    </>
  );
}
