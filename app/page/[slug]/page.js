import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import pageContent from "@/data/pageContent";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return Object.keys(pageContent).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = pageContent[slug];
  if (!page) return { title: "Page Not Found" };
  return {
    title: `${page.title} — Consulate General of India, Jaffna`,
    description: `${page.title} - Official page of the Consulate General of India, Jaffna, Sri Lanka`,
  };
}

export default async function ContentPage({ params }) {
  const { slug } = await params;
  const page = pageContent[slug];

  if (!page) {
    notFound();
  }

  return (
    <>
      <TopBar />
      <Header />
      <main id="contentStart" style={{ minHeight: "60vh" }}>
        {/* Breadcrumb */}
        <div style={{
          background: "#f0f4ff",
          padding: "14px 0",
          borderBottom: "1px solid #e5e7eb",
        }}>
          <div className="container">
            <nav style={{
              display: "flex",
              gap: "8px",
              fontSize: "0.88rem",
              color: "#6b7280",
              flexWrap: "wrap",
            }}>
              {page.breadcrumb.map((item, idx) => (
                <span key={idx} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  {idx === 0 ? (
                    <a href="/" style={{ color: "var(--primary)", fontWeight: 600 }}>{item}</a>
                  ) : idx === page.breadcrumb.length - 1 ? (
                    <span style={{ color: "var(--text)" }}>{item}</span>
                  ) : (
                    <span>{item}</span>
                  )}
                  {idx < page.breadcrumb.length - 1 && <span style={{ color: "#d1d5db" }}>›</span>}
                </span>
              ))}
            </nav>
          </div>
        </div>

        {/* Page Header */}
        <div style={{
          background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)",
          padding: "40px 0",
          color: "white",
        }}>
          <div className="container">
            <h1 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "2rem",
              fontWeight: 700,
              margin: 0,
            }}>
              {page.title}
            </h1>
          </div>
        </div>

        {/* Page Content */}
        <div style={{ padding: "50px 0" }}>
          <div className="container">
            <div
              className="page-content-body"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
