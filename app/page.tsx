import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { TrustedBy } from "@/components/TrustedBy/TrustedBy";
import { Features } from "@/components/Features/Features";
import { Showcase } from "@/components/Showcase/Showcase";
import { Stats } from "@/components/Stats/Stats";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { Footer } from "@/components/Footer/Footer";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { MobileCTA } from "@/components/MobileCTA/MobileCTA";
import styles from "./page.module.css";

export const metadata = {
  title: "Elite Eats | Taste, Comfort and Quality in Every Dish",
  description:
    "Experience exceptional dining at Elite Eats. Reserve your table, explore our menu, or order for delivery.",
};

export default function HomePage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustedBy />
        <Features />
        <Showcase />
        <Stats />
        <FinalCTA />
      </main>
      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
      <MobileCTA />
    </div>
  );
}
