import { useState } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import HeroStage3D from './ui/HeroStage3D';
import SignalWaves from './ui/SignalWaves';
import VideoModal from './ui/VideoModal';
import { BRAND } from '../config/site';

export default function Hero() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-midnight">
        {/* Subtle sunlit 5G tower atmosphere smoothly dissolved at bottom edge */}
        <img
          src={BRAND.backgrounds.heroTower}
          alt=""
          aria-hidden="true"
          className="photo-fade-bottom pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover object-right opacity-45 select-none"
          fetchPriority="high"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/45"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-midnight via-midnight/70 to-transparent"
          aria-hidden="true"
        />
        {/* Breathing vibrant emerald ambient aura */}
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute -left-32 top-8 -z-20 h-[26rem] w-[26rem] rounded-full bg-brand-400/22 blur-[110px]"
        />
        {/* Sweeping 3D contour signal waves with flowing light pulses */}
        <SignalWaves className="wave-fade absolute inset-x-0 bottom-4 -z-10 h-64 w-full opacity-90 sm:h-80" />

        <div className="container-page grid items-center gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:pb-28 lg:pt-20">
          <div className="max-w-xl">
            <p className="animate-fade-in inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-400">
              <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-brand-400 to-gold-400" aria-hidden="true" />
              Telecom Field Operations &amp; Close-Out
            </p>

            <h1
              id="hero-heading"
              style={{ animationDelay: '90ms' }}
              className="animate-fade-in mt-5 text-4xl font-bold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.5rem]"
            >
              Power field operations to{' '}
              <span className="text-gradient-vibrant">save time and close out faster.</span>
            </h1>

            <p
              style={{ animationDelay: '180ms' }}
              className="animate-fade-in mt-6 text-base leading-relaxed text-brand-100/90 sm:text-lg"
            >
              Abarca is a purpose-built web and Android platform that connects telecom crews to the office in real time—from
              NTP and site surveys to automated Close-Out Package PDFs and invoicing.
            </p>

            <div style={{ animationDelay: '270ms' }} className="animate-fade-in mt-9 flex flex-col gap-3.5 sm:flex-row">
              <a
                href="#demo"
                className="relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-brand-400 to-brand-500 px-7 py-4 text-xs font-bold uppercase tracking-[0.1em] text-midnight shadow-[0_14px_36px_-8px_rgba(0,208,104,0.6)] transition-colors duration-200 hover:brightness-110"
              >
                <span
                  aria-hidden="true"
                  className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
                Schedule a Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="glass-dark inline-flex items-center justify-center gap-2 rounded-lg px-6 py-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:border-brand-400/60"
              >
                <PlayCircle className="h-4 w-4 text-brand-400" aria-hidden="true" />
                Watch Product Demo
              </button>
            </div>
          </div>

          <HeroStage3D />
        </div>
      </section>

      <VideoModal
        open={demoOpen}
        mp4Src={BRAND.videos.fullMp4}
        webmSrc={BRAND.videos.fullWebm}
        poster={BRAND.videos.poster}
        title="Abarca Platform — Full End-to-End Walkthrough (1:25)"
        caption="9-Stage Pipeline, Crew Calendar, Close-Out Builder, Android Field Crew App, 1-Click COP PDF Engine, and Invoicing."
        onClose={() => setDemoOpen(false)}
      />
    </>
  );
}
