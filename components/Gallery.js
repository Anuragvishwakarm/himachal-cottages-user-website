"use client";

import Link from "next/link";
import {
  useMemo,
  useState,
} from "react";

import {
  getMediaUrl,
  handleImageError,
  VILLA_FALLBACK_IMAGE,
} from "../lib/media";


const fallbackImages = [
  {
    id: "fallback-1",
    image_url:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=85",
    alt_text: "Mountain valley landscape",
  },
  {
    id: "fallback-2",
    image_url:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1400&q=85",
    alt_text: "Premium hillside residence",
  },
  {
    id: "fallback-3",
    image_url:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85",
    alt_text: "Himalayan mountain views",
  },
];


function humanize(value) {
  return String(value || "Property")
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );
}


export default function Gallery({
  images = [],
  villas = [],
  loading = false,
}) {
  const [selected, setSelected] =
    useState(null);

  const [activeType, setActiveType] =
    useState("ALL");


  const villaMap = useMemo(() => {
    return new Map(
      villas.map((villa) => [
        villa.id,
        villa,
      ])
    );
  }, [villas]);


  const gallery = useMemo(() => {
    if (!images.length) {
      return fallbackImages;
    }

    return [...images].sort((a, b) => {
      if (a.is_primary !== b.is_primary) {
        return a.is_primary ? -1 : 1;
      }

      return (
        (a.sort_order || 0) -
        (b.sort_order || 0)
      );
    });
  }, [images]);


  const propertyTypes = useMemo(() => {
    const types = gallery
      .map((image) =>
        villaMap.get(image.villa_id)
          ?.property_type
      )
      .filter(Boolean);

    return [
      "ALL",
      ...new Set(types),
    ];
  }, [gallery, villaMap]);


  const filteredGallery = useMemo(() => {
    if (activeType === "ALL") {
      return gallery;
    }

    return gallery.filter((image) => {
      const villa =
        villaMap.get(image.villa_id);

      return (
        villa?.property_type ===
        activeType
      );
    });
  }, [
    gallery,
    villaMap,
    activeType,
  ]);


  return (
    <main
      className="gallery-page"
      style={{
        minHeight: "100vh",
        background: "#f8f6f2",
      }}
    >
      <section
        style={{
          minHeight: "460px",
          padding: "160px 7vw 70px",
          display: "flex",
          alignItems: "flex-end",
          background:
            "linear-gradient(rgba(7,24,15,.38), rgba(7,24,15,.82)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800&q=88') center/cover",
        }}
      >
        <div
          style={{
            maxWidth: "850px",
          }}
        >
          <div
            className="eyebrow mb-4"
            style={{
              color: "var(--gold)",
            }}
          >
            Property Gallery
          </div>

          <h1
            className="section-title text-5xl md:text-7xl"
            style={{
              color: "var(--cream)",
              lineHeight: 1.04,
            }}
          >
            Explore Spaces
            <br />

            <em
              style={{
                color: "var(--gold-lt)",
              }}
            >
              Designed for Better Living
            </em>
          </h1>

          <p
            className="font-body mt-6 leading-relaxed"
            style={{
              maxWidth: "630px",
              color: "rgba(225,235,228,.74)",
            }}
          >
            Browse property exteriors, interiors,
            balconies, landscape views and architectural
            details from our available collection.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-10">
            <div>
              <div
                className="eyebrow mb-3"
                style={{
                  color: "var(--cedar)",
                }}
              >
                Visual Collection
              </div>

              <h2
                className="section-title text-4xl md:text-5xl"
                style={{
                  color: "var(--pine)",
                }}
              >
                Property Images
              </h2>
            </div>

            <Link
              href="/properties"
              className="font-display text-xs tracking-[.14em] uppercase"
              style={{
                color: "var(--cedar)",
              }}
            >
              Browse all properties →
            </Link>
          </div>

          {propertyTypes.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-10">
              {propertyTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setActiveType(type)
                  }
                  style={{
                    padding:
                      "10px 16px",
                    border:
                      "1px solid rgba(24,61,42,.25)",
                    background:
                      activeType === type
                        ? "var(--pine)"
                        : "transparent",
                    color:
                      activeType === type
                        ? "white"
                        : "var(--pine)",
                    cursor: "pointer",
                    textTransform:
                      "uppercase",
                    fontSize: "10px",
                    letterSpacing:
                      ".1em",
                    fontWeight: 800,
                  }}
                >
                  {type === "ALL"
                    ? "All Properties"
                    : humanize(type)}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="skeleton-wide" />
          ) : filteredGallery.length ===
            0 ? (
            <div className="empty-state">
              No gallery images found.
            </div>
          ) : (
            <div className="gallery-grid">
              {filteredGallery.map(
                (image, index) => {
                  const property =
                    villaMap.get(
                      image.villa_id
                    );

                  return (
                    <button
                      key={image.id}
                      type="button"
                      className={`gallery-tile tile-${index % 5}`}
                      onClick={() =>
                        setSelected({
                          ...image,
                          property,
                        })
                      }
                      aria-label={`Open ${
                        property?.title ||
                        image.alt_text ||
                        "property image"
                      }`}
                    >
                      <img
                        src={getMediaUrl(
                          image.image_url,
                          VILLA_FALLBACK_IMAGE
                        )}
                        onError={(event) =>
                          handleImageError(
                            event,
                            VILLA_FALLBACK_IMAGE
                          )
                        }
                        alt={
                          image.alt_text ||
                          property?.title ||
                          "Property gallery"
                        }
                      />

                      <div className="gallery-overlay">
                        <div>
                          <small>
                            {humanize(
                              property?.property_type
                            )}
                          </small>

                          <span>
                            {property?.title ||
                              image.alt_text ||
                              "Himachal Cottages"}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                }
              )}
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div
          className="gallery-lightbox"
          onClick={() =>
            setSelected(null)
          }
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="gallery-close"
            onClick={() =>
              setSelected(null)
            }
          >
            ×
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <img
              src={getMediaUrl(
                selected.image_url,
                VILLA_FALLBACK_IMAGE
              )}
              onError={(event) =>
                handleImageError(
                  event,
                  VILLA_FALLBACK_IMAGE
                )
              }
              alt={
                selected.alt_text ||
                selected.property?.title ||
                "Gallery preview"
              }
            />

            <div className="gallery-lightbox-caption">
              <div>
                <small>
                  Property Preview
                </small>

                <h3>
                  {selected.property
                    ?.title ||
                    selected.alt_text ||
                    "Himachal Cottages"}
                </h3>
              </div>

              {selected.property?.slug && (
                <Link
                  href={`/properties/${selected.property.slug}`}
                >
                  View property details →
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}