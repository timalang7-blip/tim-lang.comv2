'use client';
import React from 'react';
import { Instagram, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const LOGO_SRC = "/logo.png";
const HERO_YT_ID = "TIadjNM1Kls";
const CONTACT_EMAIL = "tim@lang.ch";
const IG_USERNAME = "timlangproductions";
const PLAYLIST_URL = "https://youtube.com/playlist?list=PLRq7byYSRP7i6wsGB6cHTnT9wCn4z5Q44&si=eQkEN37aB2Vy8uEZ";

const VIDEO_IDS = [
  "QsVVr7OUYtw","zWXudsCFqXk","j-7_YwDILMs","joR79Q_Nu4U",
  "vk_-KRiw3l0","xLmmVxMjWuI","KczTtPQB5SE","O7JOj6fWIs8",
  "lRal38Lw1vg","8_W8znOF2Hc","GKAQ2COYS9U","wEKeIvmzbiM"
];

const btnAccent = "inline-block bg-brand-blue text-white hover:brightness-125 transition-colors rounded-xl px-6 py-3 font-semibold";
const field = "w-full rounded-xl bg-neutral-900 text-white placeholder-gray-400 border border-white/20 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue outline-none px-3 py-3";

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-black/70 backdrop-blur border-b border-white/10">
      <div className="container py-3 flex flex-col items-center gap-2 md:flex-row md:items-center md:justify-between">
        <a href="#home" className="order-1 md:order-none">
          <img src={LOGO_SRC} alt="Tim Lang Productions" className="h-12 md:h-16 w-auto mx-auto" />
        </a>
        {/* Mobile CTA */}
        <div className="order-2 flex md:hidden w-full justify-center gap-2">
          <a href="#portfolio" className="inline-block bg-white text-black hover:bg-neutral-200 rounded-xl px-4 py-2 text-sm font-semibold">Portfolio</a>
          <a href="#kontakt" className="inline-block bg-brand-blue text-white hover:brightness-125 rounded-xl px-4 py-2 text-sm font-semibold">Projekt anfragen</a>
        </div>
        {/* Desktop CTAs */}
        <nav className="hidden md:flex items-center gap-3">
          <a href="#portfolio" className="inline-block bg-white text-black hover:bg-neutral-200 rounded-xl px-4 py-2 font-semibold">Portfolio</a>
          <a href="#kontakt" className="inline-block bg-brand-blue text-white hover:brightness-125 rounded-xl px-4 py-2 font-semibold">Projekt anfragen</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="border-b border-white/10 bg-black">
      <div className="container py-10 md:py-16 text-center">
        <p className="uppercase tracking-[.25em] text-lg md:text-2xl text-white mb-6">Latest work</p>
        <h1 className="sr-only">Tim Lang Productions – Musikvideos, Image- & Werbevideos</h1>
        <div className="rounded-2xl overflow-hidden shadow-soft border border-white/10 bg-black">
          <div className="w-full" style={{ aspectRatio: "16 / 9" }}>
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${HERO_YT_ID}?rel=0&modestbranding=1&start=229`}
              title="Tim Lang — Latest Work"
              frameBorder="0"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="border-t border-white/10 bg-neutral-900">
      <div className="container py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Portfolio</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-white/15 shadow-soft">
          <script src="https://cdn.lightwidget.com/widgets/lightwidget.js"></script>
          <iframe
            src="//lightwidget.com/widgets/f7b7821c911d563c8bf8325a72462291.html"
            scrolling="no"
            className="lightwidget-widget w-full"
            style={{ border: 0, width: "100%", height: "620px", overflow: "hidden" }}
            allowtransparency="true"
          />
        </div>
      </div>
    </section>
  );
}

function VideoCard({ id }) {
  const [playing, setPlaying] = React.useState(false);
  const thumb = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="rounded-2xl overflow-hidden border border-white/15 shadow-soft bg-black">
      <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
        {!playing ? (
          <button onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full focus:outline-none" aria-label="Video abspielen">
            <img src={thumb} alt="Video thumbnail" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full p-4 bg-white/90 group-hover:bg-white transition-colors shadow-soft">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M8 5v14l11-7L8 5z" fill="#000"/></svg>
              </div>
            </div>
          </button>
        ) : (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
            title={`Tim Lang – ${id}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
      </div>
    </motion.div>
  );
}

function MusicVideos() {
  const ids = VIDEO_IDS;
  return (
    <section id="musikvideos" className="border-t border-white/10 bg-black">
      <div className="container py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Musikvideos</h2>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {ids.map((vid) => (<VideoCard key={vid} id={vid} />))}
        </div>

        {/* CTA unter dem Grid */}
        <div className="text-center mt-10">
          <a href={PLAYLIST_URL} target="_blank" rel="noreferrer" className={btnAccent}>
            Alle Musikvideos anzeigen
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="kontakt" className="border-t border-white/10 bg-neutral-900">
      <div className="container py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Kontakt</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="flex flex-col gap-3">
              <a href={`https://instagram.com/${IG_USERNAME}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-gray-200 hover:text-white">
                <Instagram className="w-5 h-5" /> @{IG_USERNAME}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-gray-200 hover:text-white">
                <Mail className="w-5 h-5" /> {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-neutral-950 border border-white/15 shadow-soft p-6">
            {/* mailto: öffnet Mail-App; kein Server notwendig */}
            <form action={`mailto:${CONTACT_EMAIL}`} method="post" encType="text/plain" className="grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-100">Name</label>
                  <input name="Name" placeholder="Dein Name" className={field} required />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-100">E-Mail</label>
                  <input name="Email" type="email" placeholder="dein@email.ch" className={field} required />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-100">Nachricht</label>
                <textarea name="Nachricht" rows="5" placeholder="Worum geht's? Ziel/Stimmung, Timing, Budgetrahmen (optional)." className={field} required />
              </div>
              <div className="flex gap-3 items-center">
                <button type="submit" className={btnAccent}>Nachricht senden</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} Tim Lang Productions</p>
        <div className="flex items-center gap-4">
          <a href={`https://instagram.com/${IG_USERNAME}`} target="_blank" rel="noreferrer" className="text-gray-200 hover:text-white">
            <Instagram className="w-5 h-5" />
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-gray-200 hover:text-white">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <Portfolio />
      <MusicVideos />
      <Contact />
      <Footer />
    </div>
  );
}
