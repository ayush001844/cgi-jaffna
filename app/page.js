import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import AnnouncementCards from "@/components/AnnouncementCards";
import AboutSection from "@/components/AboutSection";
import ConsulMessage from "@/components/ConsulMessage";
import PressReleases from "@/components/PressReleases";
import QuickLinks from "@/components/QuickLinks";
import SocialFeeds from "@/components/SocialFeeds";
import PhotoGallery from "@/components/PhotoGallery";
import PartnerTicker from "@/components/PartnerTicker";
import ContactMap from "@/components/ContactMap";
import NewsPopup from "@/components/NewsPopup";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main id="contentStart">
        <HeroSlider />
        <AnnouncementCards />
        <AboutSection />
        <ConsulMessage />
        <PressReleases />
        <QuickLinks />
        <SocialFeeds />
        <PhotoGallery />
        <PartnerTicker />
        <ContactMap />
      </main>
      <Footer />
      <NewsPopup />
    </>
  );
}
