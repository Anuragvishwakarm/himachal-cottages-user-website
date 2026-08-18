"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";
import {
  SettingsProvider,
} from "../../components/SettingsProvider";

import { api } from "../../lib/api";
import {
  getMediaUrl,
  VILLA_FALLBACK_IMAGE,
} from "../../lib/media";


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


export default function LocationsPage() {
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
      api.publicLocations(),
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

          setLocations(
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
              "Locations load nahi ho sake."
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


  return (
    <SettingsProvider
      settings={settings}
    >
      <Navbar />

      <main className="locations-page">
        <section className="locations-hero">
          <div>
            <span className="locations-eyebrow">
              Premium destinations
            </span>

            <h1>
              Discover Mountain
              Locations
            </h1>

            <p>
              Explore premium villa
              communities across Himachal
              Pradesh, with travel
              connectivity, nearby
              essentials and handpicked
              mountain homes.
            </p>
          </div>
        </section>

        <section className="locations-content">
          {error && (
            <div className="api-alert">
              {error}
            </div>
          )}

          {loading ? (
            <div className="locations-grid">
              {[1, 2, 3].map(
                (item) => (
                  <div
                    key={item}
                    className="location-card location-card-skeleton"
                  />
                )
              )}
            </div>
          ) : locations.length === 0 ? (
            <div className="locations-empty">
              No active locations found.
            </div>
          ) : (
            <div className="locations-grid">
              {locations.map(
                (location) => (
                  <Link
                    key={location.id}
                    href={`/locations/${location.id}`}
                    className="location-card"
                  >
                    <div className="location-card-image">
                      <img
                        src={
                          location.primary_image_url
                            ? getMediaUrl(
                                location.primary_image_url
                              )
                            : VILLA_FALLBACK_IMAGE
                        }
                        alt={
                          location.project_name
                        }
                        onError={(event) => {
                          event.currentTarget.onerror =
                            null;

                          event.currentTarget.src =
                            VILLA_FALLBACK_IMAGE;
                        }}
                      />

                      <div className="location-card-overlay" />

                      <div className="location-card-city">
                        {location.city},{" "}
                        {location.state}
                      </div>
                    </div>

                    <div className="location-card-body">
                      <h2>
                        {
                          location.project_name
                        }
                      </h2>

                      <p>
                        {location.address}
                      </p>

                      <div className="location-card-stats">
                        <div>
                          <strong>
                            {
                              location.villa_count
                            }
                          </strong>

                          <span>
                            Total villas
                          </span>
                        </div>

                        <div>
                          <strong>
                            {
                              location.available_villa_count
                            }
                          </strong>

                          <span>
                            Available
                          </span>
                        </div>
                      </div>

                      <div className="location-card-footer">
                        <div>
                          <small>
                            Starting from
                          </small>

                          <strong>
                            {formatPrice(
                              location.starting_price
                            )}
                          </strong>
                        </div>

                        <span>
                          Explore location →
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