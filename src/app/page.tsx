import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/homepage/Hero";
import CategorySection from "@/components/homepage/CategorySection";
import BestsellerSection from "@/components/homepage/BestsellerSection";
import FeaturedCollection from "@/components/homepage/FeaturedCollection";
import ClothingSection from "@/components/homepage/ClothingSection";
import BooksSection from "@/components/homepage/BooksSection";
import PromotionalBanner from "@/components/homepage/PromotionalBanner";
import Testimonials from "@/components/homepage/Testimonials";
import Newsletter from "@/components/homepage/Newsletter";

export const metadata = {
  title: "TinyTales – Little Things, Big Smiles!",
  description:
    "A premium kids & baby online store. Discover thoughtfully selected toys, adorable outfits, beautiful books and everyday essentials for your little ones.",
};

export default function Home() {
  return (
    <div className="flex flex-col h-full">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CategorySection />
        <BestsellerSection />
        <FeaturedCollection />
        <ClothingSection />
        <BooksSection />
        <PromotionalBanner />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
