"use client";

import Link from "next/link";
import { useMemo } from "react";

import {
  getMediaUrl,
  handleImageError,
  VILLA_FALLBACK_IMAGE,
} from "../lib/media";


const PROPERTY_TYPE_LABELS = {
  VILLA: "Villa",
  APARTMENT: "Apartment",
  APARTMENT_BUILDING: "Apartment Building",
  BUILDER_FLOOR: "Builder Floor",
  FARMHOUSE: "Farmhouse",
  RESIDENTIAL_PLOT: "Residential Plot",
  COMMERCIAL_SHOP: "Commercial Shop",
  OFFICE: "Office",
  WAREHOUSE: "Warehouse",
  HOTEL_RESORT: "Hotel / Resort",
};


function humanizeType(value) {
  if (!value) {
    return "Property";
  }

  return (
    PROPERTY_TYPE_LABELS[value] ||
    String(value)
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      )
  );
}


function formatPrice(value) {
  if (value == null) {
    return "Price on request";
  }

  const amount = Number(value);

  if (Number.isNaN(amount)) {
    return String(value);
  }

  if (amount >= 10000000) {
    return `₹${(
      amount / 10000000
    ).toFixed(2)} Cr`;
  }

  if (amount >= 100000) {
    return `₹${(
      amount / 100000
    ).toFixed(1)} Lakh`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}


export default function Cottages({
  villas = [],
  images = [],
  loading,
  onSchedule,
}) {
  const imageMap = useMemo(() => {
    const map = new Map();

    images.forEach((image) => {
      const current = map.get(
        image.villa_id
      );

      if (
        !current ||
        image.is_primary
      ) {
        map.set(
          image.villa_id,
          image
        );
      }
    });

    return map;
  }, [images]);


  const activeProperties =
    villas.filter(
      (property) =>
        property.is_active !== false &&
        property.status !== "HIDDEN"
    );


  return (
    <section
      id="properties"
      className="py-28"
      style={{
        background: "#f0ebe2",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-7">
          <div className="reveal">
            <div
              className="eyebrow mb-4 flex items-center gap-3"
              style={{
                color: "var(--cedar)",
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 1,
                  background: "var(--cedar)",
                  display: "inline-block",
                }}
              />

              Handpicked Collection
            </div>

            <h2
              className="section-title text-4xl md:text-5xl"
              style={{
                color: "var(--pine)",
              }}
            >
              Featured
              <br />

              <em
                style={{
                  color: "var(--cedar)",
                }}
              >
                Properties
              </em>
            </h2>
          </div>

          <div className="reveal md:text-right">
            <p
              className="font-body text-sm mb-3"
              style={{
                color: "#6b5c50",
              }}
            >
              {loading
                ? "Loading properties…"
                : `${activeProperties.length} selected properties`}
            </p>

            <Link
              href="/properties"
              className="font-display text-xs tracking-[0.14em] uppercase"
              style={{
                color: "var(--cedar)",
              }}
            >
              View all properties →
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="skeleton-card"
              />
            ))}
          </div>
        ) : activeProperties.length === 0 ? (
          <div className="empty-state mb-16">
            No properties are currently available.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
            {activeProperties.map(
              (property, index) => {
                const image =
                  imageMap.get(property.id);

                const locationName =
                  property.location
                    ?.project_name;

                const locationText =
                  property.location
                    ? [
                        property.location.city,
                        property.location.state,
                      ]
                        .filter(Boolean)
                        .join(", ")
                    : property.address ||
                      "Location on request";

                return (
                  <article
                    key={property.id}
                    className="property-home-card reveal"
                    style={{
                      animationDelay:
                        `${index * 0.08}s`,
                    }}
                  >
                    <Link
                      href={`/properties/${property.slug}`}
                      className="property-home-image"
                      aria-label={`View ${property.title}`}
                    >
                      <img
                        src={getMediaUrl(
                          image?.image_url ||
                            property.main_image_url,
                          VILLA_FALLBACK_IMAGE
                        )}
                        onError={(event) =>
                          handleImageError(
                            event,
                            VILLA_FALLBACK_IMAGE
                          )
                        }
                        alt={
                          image?.alt_text ||
                          property.title
                        }
                      />

                      <div className="property-home-overlay" />

                      <span className="property-home-type">
                        {humanizeType(
                          property.property_type
                        )}
                      </span>

                      {property.is_featured && (
                        <span className="property-home-featured">
                          Featured
                        </span>
                      )}

                      <div className="property-home-image-copy">
                        <small>
                          {locationName ||
                            locationText}
                        </small>

                        <h3>
                          {property.title}
                        </h3>
                      </div>
                    </Link>

                    <div className="property-home-body">
                      <div className="property-home-location">
                        <span>📍</span>
                        <span>
                          {locationText}
                        </span>
                      </div>

                      <p>
                        {property.short_description ||
                          "A premium property available for private enquiry and scheduled site visits."}
                      </p>

                      <div className="property-home-facts">
                        <span>
                          {property.area_sqft ||
                            "—"}{" "}
                          sq ft
                        </span>

                        {property.bedrooms !=
                          null && (
                          <span>
                            {
                              property.bedrooms
                            }{" "}
                            beds
                          </span>
                        )}

                        {property.bathrooms !=
                          null && (
                          <span>
                            {
                              property.bathrooms
                            }{" "}
                            baths
                          </span>
                        )}
                      </div>

                      <div className="property-home-footer">
                        <div>
                          <small>
                            Starting price
                          </small>

                          <strong>
                            {formatPrice(
                              property.price
                            )}
                          </strong>
                        </div>

                        <Link
                          href={`/properties/${property.slug}`}
                        >
                          View details →
                        </Link>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onSchedule?.(
                            property
                          )
                        }
                        className="property-home-visit"
                      >
                        Schedule Private Visit
                      </button>
                    </div>
                  </article>
                );
              }
            )}
          </div>
        )}

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-7 p-8 md:p-10 reveal"
          style={{
            background: "var(--pine)",
            border:
              "1px solid rgba(201,168,76,.2)",
          }}
        >
          <div>
            <div
              className="font-display text-xl md:text-2xl mb-2"
              style={{
                color: "var(--cream)",
              }}
            >
              Need help choosing the right property?
            </div>

            <p
              className="font-body text-sm max-w-2xl"
              style={{
                color:
                  "rgba(201,216,216,.7)",
              }}
            >
              Our advisor can help you compare
              locations, property types, pricing,
              documentation and site-visit options.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onSchedule?.()
            }
            className="whitespace-nowrap font-display text-sm tracking-[.18em] uppercase px-9 py-4"
            style={{
              background: "var(--gold)",
              color: "#0d1f0d",
              border: "none",
            }}
          >
            Speak to an Advisor
          </button>
        </div>
      </div>
    </section>
  );
}