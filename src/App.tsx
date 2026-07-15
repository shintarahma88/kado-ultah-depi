import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "./config";
import GiftUnwrap from "./components/GiftUnwrap";
import Countdown from "./components/Countdown";
import PhotoGallery from "./components/PhotoGallery";
import CandleCake from "./components/CandleCake";
import WishesWall from "./components/WishesWall";
import MusicToggle from "./components/MusicToggle";

export default function App() {
  const [unwrapped, setUnwrapped] = useState(false);

  return (
    <div className="min-h-screen bg-cream">
      <AnimatePresence mode="wait">
        {!unwrapped ? (
          <motion.div key="gift" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <GiftUnwrap name={siteConfig.name} onUnwrap={() => setUnwrapped(true)} />
          </motion.div>
        ) : (
          <motion.main
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Hero */}
            <section className="pt-20 pb-10 px-6 text-center">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl md:text-6xl text-plum mb-4"
              >
                {siteConfig.heroMessage}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="text-plum/70 text-lg max-w-xl mx-auto"
              >
                {siteConfig.heroSubMessage}
              </motion.p>
            </section>

            <Countdown targetDate={siteConfig.birthdayDate} />
            <CandleCake age={siteConfig.age} name={siteConfig.name} />
            <PhotoGallery photos={siteConfig.photos} />
            <WishesWall />

            <footer className="py-16 px-6 text-center">
              <p className="font-display text-2xl text-plum max-w-xl mx-auto">
                {siteConfig.closingMessage}
              </p>
            </footer>

            <MusicToggle src={siteConfig.musicSrc} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
