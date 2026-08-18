"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  useSearchParams,
} from "next/navigation";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";
import PropertySearch from "../../components/PropertySearch";
import {
  SettingsProvider,
} from "../../components/SettingsProvider";

import { api } from "../../lib/api";

import {
  getMediaUrl,
  handleImageError,
  VILLA_FALLBACK_IMAGE,
} from "../../lib/media";


const PROPERTY_TYPE_LABELS = {
  VILLA: "Villa",
  APARTMENT: "Apartment",
  APARTMENT_BUILDING:
    "Apartment Building",
  BUILDER_FLOOR:
    "Builder Floor",
  FARMHOUSE: "Farmhouse",
  RESIDENTIAL_PLOT:
    "Residential Plot",
  COMMERCIAL_SHOP:
    "Commercial Shop",
  OFFICE: "Office",
  WAREHOUSE: "Warehouse",
  HOTEL_RESORT:
    "Hotel / Resort",
};


function humanize(value) {
  return (
    PROPERTY_TYPE_LABELS[value] ||
    String(value || "")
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

  return new Intl.NumberFormat(
    "en-IN",
    {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }
  ).format(amount);
}


export default function PropertiesPage() {
  const searchParams =
    useSearchParams();

  const stateFilter =
    searchParams.get("state") || "";

  const locationFilter =
    searchParams.get("location_id") || "";

  const propertyTypeFilter =
    searchParams.get(
      "property_type"
    ) || "";


  const [villas, setVillas] =
    useState([]);

  const [images, setImages] =
    useState([]);

  const [locations, setLocations] =
    useState([]);

  const [settings, setSettings] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  useEffect(() => {
    let active = true;

    Promise.all([
      api.villas(),
      api.villaImages(),
      api.locations(),
      api.settings(),
    ])
      .then(
        ([
          villaData,
          imageData,
          locationData,
          settingsData,
        ]) => {
          if (!active) {
            return;
          }

          setVillas(
            Array.isArray(villaData)
              ? villaData
              : []
          );

          setImages(
            Array.isArray(imageData)
              ? imageData
              : []
          );

          setLocations(
            Array.isArray(locationData)
              ? locationData
              : []
          );

          setSettings(
            settingsData
          );
        }
      )
      .catch((error) => {
        if (active) {
          setError(
            error.message ||
              "Properties load nahi ho sakin."
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);


  const imageMap = useMemo(() => {
    const map = new Map();

    images.forEach((image) => {
      const current =
        map.get(image.villa_id);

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


  const locationMap = useMemo(() => {
    return new Map(
      locations.map(
        (location) => [
          String(location.id),
          location,
        ]
      )
    );
  }, [locations]);


  const filteredProperties =
    useMemo(() => {
      return villas.filter(
        (villa) => {
          if (
            villa.is_active === false
          ) {
            return false;
          }

          const location =
            locationMap.get(
              String(
                villa.location_id
              )
            );

          if (
            stateFilter &&
            location?.state !==
              stateFilter
          ) {
            return false;
          }

          if (
            locationFilter &&
            String(
              villa.location_id
            ) !==
              String(
                locationFilter
              )
          ) {
            return false;
          }

          if (
            propertyTypeFilter &&
            villa.property_type !==
              propertyTypeFilter
          ) {
            return false;
          }

          return true;
        }
      );
    }, [
      villas,
      locationMap,
      stateFilter,
      locationFilter,
      propertyTypeFilter,
    ]);


  return (
    <SettingsProvider
      settings={settings}
    >
      <Navbar />

      <main className="properties-search-page">
        <section className="properties-search-hero">
          <div className="properties-search-hero-inner">
            <span>
              Property Collection
            </span>

            <h1>
              Find Your Ideal Property
            </h1>

            <p>
              Search residential and
              commercial properties by
              state, location and property
              type.
            </p>

            <PropertySearch
              locations={locations}
              villas={villas}
            />
          </div>
        </section>

        <section className="properties-results">
          <div className="properties-results-head">
            <div>
              <span>
                Search results
              </span>

              {/* <h2>
                {loading
                  ? "Finding properties…"
                  : `${filteredProperties.length} properties found`}
              </h2> */}
            </div>

            {(stateFilter ||
              locationFilter ||
              propertyTypeFilter) && (
              <Link
                href="/properties"
                className="properties-clear-filters"
              >
                Clear filters
              </Link>
            )}
          </div>

          <div className="properties-active-filters">
            {stateFilter && (
              <span>
                State: {stateFilter}
              </span>
            )}

            {locationFilter && (
              <span>
                Location:{" "}
                {locationMap.get(
                  String(
                    locationFilter
                  )
                )?.project_name ||
                  locationFilter}
              </span>
            )}

            {propertyTypeFilter && (
              <span>
                Type:{" "}
                {humanize(
                  propertyTypeFilter
                )}
              </span>
            )}
          </div>

          {error && (
            <div className="api-alert">
              {error}
            </div>
          )}

          {loading ? (
            <div className="properties-grid">
              {[1, 2, 3].map(
                (item) => (
                  <div
                    key={item}
                    className="property-result-skeleton"
                  />
                )
              )}
            </div>
          ) : filteredProperties.length ===
            0 ? (
            <div className="properties-empty">
              <h3>
                No matching properties
                found
              </h3>

              <p>
                State, location ya
                property type filter
                change karke dobara search
                karein.
              </p>

              <Link
                href="/properties"
                className="property-result-button"
              >
                View all properties
              </Link>
            </div>
          ) : (
            <div className="properties-grid">
              {filteredProperties.map(
                (villa) => {
                  const image =
                    imageMap.get(
                      villa.id
                    );

                  const location =
                    locationMap.get(
                      String(
                        villa.location_id
                      )
                    );

                  return (
                    <article
                      key={villa.id}
                      className="property-result-card"
                    >
                      <Link
                        href={`/properties/${villa.slug}`}
                        className="property-result-image"
                      >
                        <img
                          src={getMediaUrl(
                            image?.image_url,
                            VILLA_FALLBACK_IMAGE
                          )}
                          alt={
                            image?.alt_text ||
                            villa.title
                          }
                          onError={(
                            event
                          ) =>
                            handleImageError(
                              event,
                              VILLA_FALLBACK_IMAGE
                            )
                          }
                        />

                        <div className="property-result-overlay" />

                        <span className="property-result-type">
                          {humanize(
                            villa.property_type
                          )}
                        </span>

                        {villa.is_featured && (
                          <span className="property-result-featured">
                            Featured
                          </span>
                        )}
                      </Link>

                      <div className="property-result-body">
                        <small>
                          {location
                            ? `${location.city}, ${location.state}`
                            : "Location on request"}
                        </small>

                        <h3>
                          {villa.title}
                        </h3>

                        <p>
                          {villa.short_description ||
                            villa.address ||
                            "Premium property available for private enquiry."}
                        </p>

                        <div className="property-result-facts">
                          <span>
                            {villa.area_sqft ||
                              "—"}{" "}
                            sq ft
                          </span>

                          <span>
                            {villa.bedrooms ??
                              "—"}{" "}
                            beds
                          </span>

                          <span>
                            {villa.bathrooms ??
                              "—"}{" "}
                            baths
                          </span>
                        </div>

                        <div className="property-result-footer">
                          <strong>
                            {formatPrice(
                              villa.price
                            )}
                          </strong>

                          <Link
                            href={`/properties/${villa.slug}`}
                          >
                            View details →
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                }
              )}
            </div>
          )}
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </SettingsProvider>
  );
}