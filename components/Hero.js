"use client";

import {
  useSettings,
} from "./SettingsProvider";

import {
  getMediaUrl,
} from "../lib/media";

import PropertySearch from "./PropertySearch";


export default function Hero({
  location,
  locations = [],
  villas = [],
  settings: settingsProp,
}) {
  const context = useSettings();

  const settings =
    settingsProp ||
    context?.settings ||
    null;


  const heroImage =
    settings?.hero_image_url
      ? getMediaUrl(
          settings.hero_image_url
        )
      : null;


  const locationText =
    location
      ? `${location.city} · ${location.state}`
      : "Premium Properties";


  const heroTitle =
    settings?.hero_title ||
    "Find Your Perfect Property";


  return (
    <section className="hero-section relative min-h-screen flex items-center overflow-hidden">
      {/* Dynamic hero background */}
      {heroImage ? (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(7, 24, 15, 0.38),
                rgba(7, 24, 15, 0.78)
              ),
              url("${heroImage}")
            `,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ) : (
        <div className="hero-bg" />
      )}


      {/* Background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'url("data:image/svg+xml,%3Csvg width=\'300\' height=\'300\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'300\' height=\'300\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
          opacity: 0.4,
        }}
      />


      {/* Hero content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 xl:px-28 pt-32 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Location eyebrow */}
          <div className="flex items-center gap-4 mb-6">
            <span
              className="h-px w-10"
              style={{
                background:
                  "var(--gold)",
              }}
            />

            <span
              className="eyebrow"
              style={{
                color:
                  "var(--gold)",

                letterSpacing:
                  "0.4em",
              }}
            >
              {locationText}
            </span>
          </div>


          {/* Main heading */}
          <h1
            className="section-title text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
            style={{
              color:
                "var(--cream)",

              maxWidth:
                "950px",

              lineHeight:
                1.03,
            }}
          >
            {heroTitle}
          </h1>


          {/* Search bar */}
          <div
            className="mt-10 lg:mt-14"
            style={{
              maxWidth:
                "1120px",
            }}
          >
            <PropertySearch
              locations={
                locations
              }
              villas={villas}
            />
          </div>
        </div>
      </div>


      {/* Scroll indicator */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
        <span
          className="eyebrow"
          style={{
            color:
              "rgba(201,168,76,0.62)",

            fontSize:
              "0.55rem",
          }}
        >
          Scroll
        </span>

        <div
          className="w-px h-10 animate-pulse"
          style={{
            background:
              "linear-gradient(to bottom, transparent, var(--gold))",
          }}
        />
      </div>
    </section>
  );
}