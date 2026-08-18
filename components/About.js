"use client";

import Link from "next/link";

export default function About() {
  const highlights = [
    {
      label: "Property Types",
      value: "Residential & Commercial",
    },
    {
      label: "Premium Locations",
      value: "Himachal Pradesh",
    },
    {
      label: "Private Visits",
      value: "By Appointment",
    },
    {
      label: "Property Information",
      value: "Clear & Transparent",
    },
  ];

  return (
    <main
      className="about-page"
      style={{
        background: "#f6f2e9",
        minHeight: "100vh",
      }}
    >
      {/* Page hero */}
      <section
        className="about-page-hero"
        style={{
          minHeight: "500px",
          padding: "160px 7vw 80px",
          display: "flex",
          alignItems: "flex-end",
          background:
            "linear-gradient(rgba(7,24,15,.35), rgba(7,24,15,.82)), url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=88') center/cover",
        }}
      >
        <div
          style={{
            maxWidth: "850px",
          }}
        >
          <div
            className="eyebrow mb-5"
            style={{
              color: "var(--gold)",
            }}
          >
            About Himachal Cottages
          </div>

          <h1
            className="section-title text-5xl md:text-7xl"
            style={{
              color: "var(--cream)",
              lineHeight: 1.05,
            }}
          >
            Helping You Discover
            <br />

            <em
              style={{
                color: "var(--gold-lt)",
              }}
            >
              Better Properties
            </em>
          </h1>

          <p
            className="font-body mt-6 leading-relaxed"
            style={{
              maxWidth: "650px",
              color: "rgba(225,235,228,.76)",
              fontSize: "1.05rem",
            }}
          >
            A premium real-estate discovery platform for
            residential, commercial and mountain properties
            across Himachal Pradesh.
          </p>
        </div>
      </section>

      {/* Main about section */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="relative reveal">
              <img
                src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1100&q=86"
                alt="Premium hillside property"
                className="w-full object-cover"
                style={{
                  aspectRatio: "4 / 5",
                  filter: "brightness(.9)",
                }}
              />

              <div
                className="absolute -bottom-8 right-4 md:-right-8 p-6 w-64"
                style={{
                  background: "var(--pine)",
                  border:
                    "1px solid rgba(201,168,76,.3)",
                  boxShadow:
                    "0 24px 55px rgba(13,31,13,.22)",
                }}
              >
                <div
                  className="eyebrow mb-3"
                  style={{
                    color: "var(--gold)",
                    fontSize: ".6rem",
                  }}
                >
                  Curated Collection
                </div>

                <p
                  className="font-display text-lg leading-snug"
                  style={{
                    color: "var(--cream)",
                  }}
                >
                  Properties selected for location,
                  planning, comfort and long-term value.
                </p>

                <p
                  className="font-body text-xs mt-3 leading-relaxed"
                  style={{
                    color:
                      "rgba(201,216,216,.65)",
                  }}
                >
                  Review complete property information
                  before scheduling your visit.
                </p>
              </div>

              <div
                className="absolute top-6 -left-3 md:-left-5 px-5 py-4 text-center"
                style={{
                  background: "var(--gold)",
                }}
              >
                <div
                  className="font-display text-xs font-bold"
                  style={{
                    color: "#0d1f0d",
                    lineHeight: 1.5,
                  }}
                >
                  PREMIUM
                  <br />
                  PROPERTY
                  <br />
                  PORTAL
                </div>
              </div>
            </div>

            <div className="reveal">
              <div
                className="eyebrow mb-4 flex items-center gap-3"
                style={{
                  color: "var(--cedar)",
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 1,
                    background: "var(--cedar)",
                    display: "inline-block",
                  }}
                />

                Our Approach
              </div>

              <h2
                className="section-title text-4xl md:text-5xl mb-7"
                style={{
                  color: "var(--pine)",
                }}
              >
                Property Discovery
                <br />

                <em
                  style={{
                    color: "var(--cedar)",
                  }}
                >
                  Made Simple
                </em>
              </h2>

              <p
                className="font-body leading-relaxed mb-5"
                style={{
                  color: "#4a3f38",
                  fontSize: ".98rem",
                }}
              >
                Himachal Cottages brings residential and
                commercial properties together in one
                transparent and user-friendly platform.
                Users can search by state, project location
                and property type.
              </p>

              <p
                className="font-body leading-relaxed mb-8"
                style={{
                  color: "#62564d",
                  fontSize: ".95rem",
                }}
              >
                Every property detail page can include its
                gallery, floor plans, premium amenities,
                exact location, travel essentials, nearby
                places and private site-visit options.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col p-4"
                    style={{
                      background:
                        "rgba(201,168,76,.06)",
                      borderLeft:
                        "2px solid var(--gold)",
                    }}
                  >
                    <span
                      className="eyebrow text-[.58rem] mb-1"
                      style={{
                        color: "var(--cedar)",
                      }}
                    >
                      {item.label}
                    </span>

                    <span
                      className="font-display text-lg"
                      style={{
                        color: "var(--pine)",
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/properties"
                  className="inline-flex items-center gap-3 font-display text-sm tracking-widest uppercase px-8 py-4 transition-all duration-300 hover:scale-[1.03]"
                  style={{
                    background: "var(--pine)",
                    color: "var(--gold)",
                  }}
                >
                  Explore Properties
                  <span>→</span>
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center font-display text-sm tracking-widest uppercase px-8 py-4"
                  style={{
                    color: "var(--pine)",
                    border:
                      "1px solid rgba(24,61,42,.45)",
                  }}
                >
                  Contact Advisor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        className="py-24"
        style={{
          background: "var(--pine)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="mb-12">
            <div
              className="eyebrow mb-4"
              style={{
                color: "var(--gold)",
              }}
            >
              How It Works
            </div>

            <h2
              className="section-title text-4xl md:text-5xl"
              style={{
                color: "var(--cream)",
              }}
            >
              A Simple Property Journey
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                number: "01",
                title: "Search",
                text: "Filter properties by state, location and property type.",
              },
              {
                number: "02",
                title: "Review",
                text: "Explore gallery, floor plans, amenities and travel details.",
              },
              {
                number: "03",
                title: "Visit",
                text: "Send an enquiry or schedule a private site visit.",
              },
            ].map((step) => (
              <article
                key={step.number}
                className="p-7"
                style={{
                  border:
                    "1px solid rgba(201,168,76,.22)",
                  background:
                    "rgba(255,255,255,.04)",
                }}
              >
                <span
                  className="font-display text-3xl"
                  style={{
                    color: "var(--gold)",
                  }}
                >
                  {step.number}
                </span>

                <h3
                  className="font-display text-2xl mt-5 mb-3"
                  style={{
                    color: "var(--cream)",
                  }}
                >
                  {step.title}
                </h3>

                <p
                  className="font-body text-sm leading-relaxed"
                  style={{
                    color:
                      "rgba(220,231,223,.67)",
                  }}
                >
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}