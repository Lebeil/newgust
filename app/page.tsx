"use client";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal, .reveal-clip, .scale-in")
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle("is-inview", e.isIntersecting));
    }, { threshold: 0.2 });
    targets.forEach((el) => observer.observe(el));

    // Slider logic
    const sliderTrack = document.getElementById("slider-track") as HTMLElement;
    const prevBtn = document.getElementById("slider-prev");
    const nextBtn = document.getElementById("slider-next");
    
    if (sliderTrack && prevBtn && nextBtn) {
      let currentIndex = 0;
      const totalCards = 6; // Total number of cards including duplicates
      const visibleCards = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      const maxIndex = totalCards - visibleCards;

      const updateSlider = () => {
        const cardWidth = 100 / visibleCards;
        const offset = currentIndex * cardWidth;
        sliderTrack.style.transform = `translateX(-${offset}%)`;
      };

      prevBtn.addEventListener("click", () => {
        currentIndex = Math.max(0, currentIndex - 1);
        updateSlider();
      });

      nextBtn.addEventListener("click", () => {
        currentIndex = Math.min(maxIndex, currentIndex + 1);
        updateSlider();
      });

      // Handle resize
      const handleResize = () => {
        const newVisibleCards = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
        currentIndex = Math.min(currentIndex, totalCards - newVisibleCards);
        updateSlider();
      };
      
      window.addEventListener("resize", handleResize);
      
      return () => {
        observer.disconnect();
        window.removeEventListener("resize", handleResize);
      };
    }

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="relative h-[88vh] md:h-[92vh] overflow-hidden reveal">
        <div className="hero-video"><div className="video-fallback bg-black/40" /></div>
        <div className="hero-overlay" />
        <div className="container relative z-10 h-full flex flex-col items-center justify-center text-center gap-6">
          <h1 className="headline leading-[0.9]">
            <span data-reveal style={{ ["--d" as any]: ".05s" }}>BADASS</span>
            <span className="outline-text" data-reveal style={{ ["--d" as any]: ".15s" }}>VIDEO</span>
            <span className="italic-hero" data-reveal style={{ ["--d" as any]: ".25s" }}>CONTENT</span>
          </h1>
          <p className="text-2xl md:text-3xl text-white/80" data-reveal style={{ ["--d" as any]: ".35s" }}>TO GROW YOUR BRAND</p>
          {/* CTA bottom-left and social bottom-right could be added here if needed */}
        </div>
        {/* LOGOS MARQUEE at bottom of hero */}
        <div className="absolute left-0 right-0 bottom-0 bg-black/60 border-t border-white/10">
          <div className="marquee py-4">
            <div className="marquee-track">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="logo-placeholder">Logo</div>
              ))}
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={`dup-${i}`} className="logo-placeholder">Logo</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* YOUR CONTENT POWERHOUSE */}
      <section id="your-content-powerhouse" className="section relative overflow-hidden bg-black">
        {/* Top marquee */}
        <div className="absolute left-0 right-0 -top-6">
          <div className="marquee py-1">
            <div className="marquee-track">
              {Array.from({ length: 18 }).map((_, i) => (
                <span key={i} className="text-xl md:text-3xl font-extrabold tracking-widest px-6">
                  CONTENT POWERHOUSE
                </span>
              ))}
              {Array.from({ length: 18 }).map((_, i) => (
                <span key={`dup-${i}`} className="text-xl md:text-3xl font-extrabold tracking-widest px-6 outline-text">
                  CONTENT POWERHOUSE
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="container grid md:grid-cols-2 gap-12 items-center reveal-clip">
          {/* Collage à gauche (placeholders inclinés) */}
          <div className="relative">
            <div className="rotate-[-10deg] w-[92%] md:w-[85%] mx-auto">
              <div className="aspect-[4/3] rounded-2xl border border-white/10 bg-white/5" data-clip />
            </div>
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[70%] md:w-[60%] rotate-[8deg]" data-clip style={{ ["--d" as any]: ".15s" }}>
              <div className="aspect-[3/2] rounded-2xl border border-white/10 bg-white/5" />
            </div>
            {/* Petit bloc au premier plan (objet 3D placeholder) */}
            <div className="absolute -bottom-6 left-8 md:left-16 h-20 w-28 rounded-xl bg-white/10 border border-white/10 shadow-xl" data-clip style={{ ["--d" as any]: ".25s" }} />
          </div>

          {/* Titre + texte à droite */}
          <div>
            <h3 className="headline leading-[0.9]">
              <span className="block" data-clip style={{ ["--d" as any]: ".05s" }}>YOUR</span>
              <span className="block" data-clip style={{ ["--d" as any]: ".15s" }}>CONTENT</span>
              <span className="block marker-accent italic" data-clip style={{ ["--d" as any]: ".25s" }}>POWERHOUSE</span>
            </h3>
            <p className="text-white/70 mt-6" data-clip style={{ ["--d" as any]: ".35s" }}>
              No solo estás buscando una empresa de producción de videos, una agencia creativa, de publicidad o un estudio de postproducción.
            </p>
            <p className="text-white/70" data-clip style={{ ["--d" as any]: ".45s" }}>
              Necesitas un "player" capaz de entender tus necesidades de contenidos digitales más complejas e inalcanzables y unificarlas, integrando todas las disciplinas a la vez de manera eficiente, ágil y flexible.
            </p>
            <div className="mt-6 text-sm md:text-base font-semibold italic uppercase text-white/90" data-clip style={{ ["--d" as any]: ".55s" }}>
              ILUSTRACIÓN, SOCIAL COMMERCE, LIBRERÍAS CREATIVAS, UGC, OLV, TVC's, TIKTOK, VÍDEOS INTERNOS, HOOK, ESTRATEGIA, ENTREVISTAS
            </div>
          </div>
        </div>
      </section>

      {/* LATEST CASES */}
      <section id="cases" className="section bg-black relative">
        <div className="container">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl md:text-5xl font-bold uppercase">LATEST CASES</h2>
            <button className="text-sm font-semibold uppercase tracking-wider hover:text-[var(--accent)] transition-colors">
              See all →
            </button>
          </div>
          
          <div className="slider relative">
            {/* Navigation Arrows */}
            <button className="slider-arrow left" id="slider-prev">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="slider-arrow right" id="slider-next">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Slider Track */}
            <div className="slider-track" id="slider-track">
              {/* Card 1: VIVO */}
              <article className="case-card">
                <div className="case-bleed">
                  <div className="media">
                    {/* Placeholder for video/image */}
                  </div>
                  <div className="case-gradient" />
                  <div className="caption">
                    <h3 className="caption-title">VIVO</h3>
                    <p className="caption-sub">ONE YEAR LIBRARY</p>
                  </div>
                </div>
              </article>

              {/* Card 2: TIKTOK Phone Frame */}
              <article className="case-card phone-frame">
                <div className="phone-screen">
                  <div className="media">
                    {/* Placeholder for video/image */}
                  </div>
                  <div className="phone-overlay">
                    <h3 className="phone-title">
                      <span>TIKTOK -</span>
                      <span>CAMPAIGN</span>
                    </h3>
                    <p className="phone-sub">DIGITAL CAMPAIGN</p>
                    <div className="dots">
                      <div className="dot active" />
                      <div className="dot" />
                    </div>
                  </div>
                </div>
              </article>

              {/* Card 3: GODO */}
              <article className="case-card">
                <div className="case-bleed">
                  <div className="media">
                    {/* Placeholder for video/image */}
                  </div>
                  <div className="case-gradient" />
                  <div className="caption">
                    <h3 className="caption-title">GODO</h3>
                    <p className="caption-sub">ALWAYS-ON</p>
                  </div>
                </div>
              </article>

              {/* Duplicate cards for continuous scroll */}
              <article className="case-card">
                <div className="case-bleed">
                  <div className="media">
                    {/* Placeholder for video/image */}
                  </div>
                  <div className="case-gradient" />
                  <div className="caption">
                    <h3 className="caption-title">VIVO</h3>
                    <p className="caption-sub">ONE YEAR LIBRARY</p>
                  </div>
                </div>
              </article>

              <article className="case-card phone-frame">
                <div className="phone-screen">
                  <div className="media">
                    {/* Placeholder for video/image */}
                  </div>
                  <div className="phone-overlay">
                    <h3 className="phone-title">
                      <span>TIKTOK -</span>
                      <span>CAMPAIGN</span>
                    </h3>
                    <p className="phone-sub">DIGITAL CAMPAIGN</p>
                    <div className="dots">
                      <div className="dot active" />
                      <div className="dot" />
                    </div>
                  </div>
                </div>
              </article>

              <article className="case-card">
                <div className="case-bleed">
                  <div className="media">
                    {/* Placeholder for video/image */}
                  </div>
                  <div className="case-gradient" />
                  <div className="caption">
                    <h3 className="caption-title">GODO</h3>
                    <p className="caption-sub">ALWAYS-ON</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* WE ARE LINKVIDS / POWERHOUSE section with animation */}
      <section id="about" className="section relative overflow-hidden reveal reveal-clip">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="headline leading-[0.95]">
              <span className="block outline-text" data-clip style={{ ["--d" as any]: ".05s" }}>WE ARE</span>
              <span className="block" data-clip style={{ ["--d" as any]: ".15s" }}>LINKVIDS</span>
              <span className="block marker-accent italic" data-clip style={{ ["--d" as any]: ".25s" }}>THE NEW CONCEPT OF</span>
              <span className="block" data-clip style={{ ["--d" as any]: ".35s" }}>POWERHOUSE</span>
            </h2>
            <div className="mt-8 space-y-3 max-w-xl" data-reveal style={{ ["--d" as any]: ".45s" }}>
              <p className="text-white/80 text-lg">DE LO NO CONVENCIONAL A LO REAL :</p>
              <p className="text-white/70">CREATIVIDAD, PRODUCCIÓN Y POSTPRODUCCIÓN ágiles para transformar ideas en contenido innovador.</p>
            </div>
          </div>
          <div data-reveal style={{ ["--d" as any]: ".25s" }}>
            <div className="video-wrapper border border-white/10 shadow-2xl aspect-[16/9]">
              <iframe
                src="https://www.youtube.com/embed/NWNsMknDnnE?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=NWNsMknDnnE"
                title="YouTube video"
                allow="autoplay; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
        {/* marquee background bottom */}
        <div className="absolute left-0 right-0 bottom-0 translate-y-1/2">
          <div className="marquee py-3">
            <div className="marquee-track">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="text-3xl md:text-5xl font-extrabold tracking-wider outline-text px-8">CONTENT POWERHOUSE</span>
              ))}
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={`dup-${i}`} className="text-3xl md:text-5xl font-extrabold tracking-wider outline-text px-8">CONTENT POWERHOUSE</span>
              ))}
            </div>
          </div>
        </div>
            </section>

      {/* NEWS Section */}
      <section id="news" className="section bg-black relative">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-4">NEWS</h2>
          </div>
          
          <div className="news-grid">
            {/* News Card 1 - Madrid Office */}
            <article className="news-card reveal" data-reveal style={{ ["--d" as any]: ".1s" }}>
              <div className="news-card-image">
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <h3 className="text-2xl font-bold mb-2">ESTAMOS</h3>
                    <h3 className="text-2xl font-bold">EN <span className="text-[var(--accent)] italic">MADRID</span></h3>
                  </div>
                </div>
              </div>
              <div className="news-card-content">
                <h3 className="news-card-title">
                  ABRIMOS NUEVAS OFICINAS EN MADRID! 🚀
                </h3>
                <p className="news-card-description">
                  ¡Grandes noticias! Abrimos nuestras nuevas oficinas en el corazón de Madrid con el apoyo de Brainy Commerce y Miguel de Reina. Descubre más sobre este emocionante paso en nuestro crecimiento.
                </p>
                <div className="news-card-cta">
                  <span>LEER MÁS</span>
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </article>

            {/* News Card 2 - DE RUY Collaboration */}
            <article className="news-card reveal" data-reveal style={{ ["--d" as any]: ".2s" }}>
              <div className="news-card-image">
                {/* Placeholder for image */}
                <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900"></div>
              </div>
              <div className="news-card-content">
                <h3 className="news-card-title">
                  DE RUY: UNA COLABORACIÓN ESTRATÉGICA CON LINKVIDS PARA REFORZAR MARCAS ICÓNICAS EN EL MERCADO DE FRAGANCIAS
                </h3>
                <p className="news-card-description">
                  Linkvids y DE RUY, unen creatividad y estrategia para revitalizar marcas icónicas en el mercado de fragancias. Desde Brummel Premium hasta Nike Perfumes, exploramos cómo nuestras campañas multimedia, spots televisivos y contenido digital han transformado la conexión de estas marcas con sus audiencias.
                </p>
                <div className="news-card-cta">
                  <span>LEER MÁS</span>
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </article>

            {/* News Card 3 - TikTok Shop Partner */}
            <article className="news-card reveal" data-reveal style={{ ["--d" as any]: ".3s" }}>
              <div className="news-card-image">
                <div className="w-full h-full bg-black flex items-center justify-center">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="white">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                      </svg>
                      <span className="text-white text-xl font-bold">TikTok Shop<br/>Partner</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="news-card-content">
                <h3 className="news-card-title">
                  LINKVIDS ES AHORA TIKTOK SHOP PARTNER EN ESPAÑA
                </h3>
                <p className="news-card-description">
                  Descubre cómo Linkvids, agencia líder en producción audiovisual, se convierte en TikTok Shop Partner en España. Potenciamos marcas y creadores con estrategias únicas de contenido y TikTok Shop.
                </p>
                <div className="news-card-cta">
                  <span>LEER MÁS</span>
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </article>
          </div>

          {/* View All News Button */}
          <div className="text-center mt-12">
            <button className="btn-news">
              VER TODAS LAS NOTICIAS
            </button>
          </div>
        </div>
      </section>
      </main>
  );
}
