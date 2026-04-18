import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import ContactMap from "@/components/ContactMap";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact Us — Consulate General of India, Jaffna",
  description: "Contact details and location of the Consulate General of India, Jaffna, Sri Lanka",
};

export default function ContactPage() {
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
            <nav style={{ display: "flex", gap: "8px", fontSize: "0.88rem", color: "#6b7280" }}>
              <a href="/" style={{ color: "var(--primary)", fontWeight: 600 }}>Home</a>
              <span style={{ color: "#d1d5db" }}>›</span>
              <span style={{ color: "var(--text)" }}>Contact Us</span>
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
            }}>Contact Us</h1>
          </div>
        </div>

        <div style={{ padding: "50px 0" }}>
          <ContactMap />
        </div>
      </main>
      <Footer />
    </>
  );
}
