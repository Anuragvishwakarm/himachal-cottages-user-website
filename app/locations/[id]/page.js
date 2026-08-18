"use client";

import Link from "next/link";
import {
  useEffect,
  useState,
} from "react";
import {
  useParams,
} from "next/navigation";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import WhatsAppButton from "../../../components/WhatsAppButton";
import {
  SettingsProvider,
} from "../../../components/SettingsProvider";

import { api } from "../../../lib/api";
import {
  getMediaUrl,
  VILLA_FALLBACK_IMAGE,
} from "../../../lib/media";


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


export default function LocationDetailPage() {
  const params = useParams();
  const locationId = params?.id;

  const [location, setLocation] =
    useState(null);

  const [settings, setSettings] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  useEffect(() => {
    if (!locationId) {
      return;
    }

    let active = true;

    Promise.all([
      api.publicLocationDetail(
        locationId
      ),
      api.settings(),
    ])
      .then(
        ([
          locationResponse,
          settingsResponse,
        ]) => {
          if (!active) {
            return;
          }

          setLocation(
            locationResponse
          );

          setSettings(
            settingsResponse
          );
        }
      )
      .catch((error) => {
        if (active) {
          setError(
            error.message ||
              "Location details load nahi ho sake."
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
  }, [locationId]);


  if (loading) {
    return (
      <div className="location-detail-loading">
        Loading location details…
      </div>
    );
  }


  if (error || !location) {
    return (
      <div className="location-detail-error">
        <h1>Location not found</h1>

        <p>
          {error ||
            "Requested location available nahi hai."}
        </p>

        <Link
          href="/locations"
          className="villa-detail-primary-button"
        >
          Back to locations
        </Link>
      </div>
    );
  }


  return (
    <SettingsProvider
      settings={settings}
    >
      <Navbar />

      <main className="location-detail-page">
        <section
          className="location-detail-hero"
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(7, 25, 15, 0.35),
                rgba(7, 25, 15, 0.78)
              ),
              url("${
                location.primary_image_url
                  ? getMediaUrl(
                      location.primary_image_url
                    )
                  : VILLA_FALLBACK_IMAGE
              }")
            `,
          }}
        >
          <div className="location-detail-hero-content">
            <span>
              {location.city} ·{" "}
              {location.state}
            </span>

            <h1>
              {
                location.project_name
              }
            </h1>

            <p>
              {location.address}
              {location.pincode
                ? ` – ${location.pincode}`
                : ""}
            </p>

            <div className="location-detail-hero-stats">
              <div>
                <strong>
                  {
                    location.villa_count
                  }
                </strong>

                <span>Total villas</span>
              </div>

              <div>
                <strong>
                  {
                    location.available_villa_count
                  }
                </strong>

                <span>Available now</span>
              </div>

              <div>
                <strong>
                  {formatPrice(
                    location.starting_price
                  )}
                </strong>

                <span>
                  Starting price
                </span>
              </div>
            </div>
          </div>
        </section>


        <section className="location-detail-section">
          <div className="location-detail-heading">
            <span>
              Destination overview
            </span>

            <h2>
              Premium living in{" "}
              {location.city}
            </h2>
          </div>

          <div className="location-detail-overview-grid">
            <div className="location-detail-info-card">
              <h3>
                Project location
              </h3>

              <p>
                {location.address}
              </p>

              <p>
                {location.city},{" "}
                {location.state}{" "}
                {location.pincode || ""}
              </p>

              {location.google_map_url && (
                <a
                  href={
                    location.google_map_url
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="villa-detail-secondary-button"
                >
                  Open Google Map
                </a>
              )}
            </div>

            <div className="location-detail-info-card">
              <h3>
                Contact this project
              </h3>

              {location.contact_phone && (
                <p>
                  Phone:{" "}
                  {
                    location.contact_phone
                  }
                </p>
              )}

              {location.contact_email && (
                <p>
                  Email:{" "}
                  {
                    location.contact_email
                  }
                </p>
              )}

              {!location.contact_phone &&
                !location.contact_email && (
                <p>
                  Contact details available
                  on request.
                </p>
              )}
            </div>
          </div>
        </section>


        {location.nearby_places
          ?.length > 0 && (
          <section className="location-detail-section">
            <div className="location-detail-heading">
              <span>
                Travel & Essentials
              </span>

              <h2>
                Everything you need,
                close by
              </h2>
            </div>

            <div className="location-travel-grid">
              {location.nearby_places.map(
                (place) => (
                  <article
                    key={place.id}
                    className="location-travel-card"
                  >
                    <div className="location-travel-icon">
                      {place.icon ||
                        "📍"}
                    </div>

                    <div>
                      <small>
                        {
                          place.category
                        }
                      </small>

                      <h3>
                        {place.name}
                      </h3>

                      <p>
                        {[
                          place.distance_km !=
                          null
                            ? `${place.distance_km} km`
                            : null,

                          place.travel_time,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>

                      {place.description && (
                        <div className="location-travel-description">
                          {
                            place.description
                          }
                        </div>
                      )}
                    </div>
                  </article>
                )
              )}
            </div>
          </section>
        )}


        <section className="location-detail-section">
          <div className="location-detail-heading">
            <span>
              Available residences
            </span>

            <h2>
              Villas at this location
            </h2>
          </div>

          {location.villas?.length ===
          0 ? (
            <div className="locations-empty">
              No active villas currently
              available at this location.
            </div>
          ) : (
            <div className="location-villa-grid">
              {location.villas.map(
                (villa) => (
                  <Link
                    key={villa.id}
                    href={`/properties/${villa.slug}`}
                    className="location-villa-card"
                  >
                    <div className="location-villa-image">
                      <img
                        src={
                          villa.primary_image_url
                            ? getMediaUrl(
                                villa.primary_image_url
                              )
                            : VILLA_FALLBACK_IMAGE
                        }
                        alt={villa.title}
                        onError={(event) => {
                          event.currentTarget.onerror =
                            null;

                          event.currentTarget.src =
                            VILLA_FALLBACK_IMAGE;
                        }}
                      />

                      {villa.is_featured && (
                        <span>
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="location-villa-body">
                      <small>
                        {villa.status}
                      </small>

                      <h3>
                        {villa.title}
                      </h3>

                      <p>
                        {villa.short_description}
                      </p>

                      <div className="location-villa-facts">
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

                      <div className="location-villa-footer">
                        <strong>
                          {formatPrice(
                            villa.price
                          )}
                        </strong>

                        <span>
                          View details →
                        </span>
                      </div>
                    </div>
                  </Link>
                )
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