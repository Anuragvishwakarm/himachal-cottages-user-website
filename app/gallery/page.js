"use client";

import {
  useEffect,
  useState,
} from "react";

import Navbar from "../../components/Navbar";
import Gallery from "../../components/Gallery";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";
import FaviconUpdater from "../../components/FaviconUpdater";

import {
  SettingsProvider,
} from "../../components/SettingsProvider";

import { api } from "../../lib/api";


export default function GalleryPage() {
  const [settings, setSettings] =
    useState(null);

  const [properties, setProperties] =
    useState([]);

  const [images, setImages] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  useEffect(() => {
    let active = true;

    Promise.all([
      api.settings(),
      api.villas(),
      api.villaImages(),
    ])
      .then(
        ([
          settingsResponse,
          propertiesResponse,
          imagesResponse,
        ]) => {
          if (!active) {
            return;
          }

          setSettings(
            settingsResponse
          );

          setProperties(
            Array.isArray(
              propertiesResponse
            )
              ? propertiesResponse
              : []
          );

          setImages(
            Array.isArray(
              imagesResponse
            )
              ? imagesResponse
              : []
          );
        }
      )
      .catch((error) => {
        if (active) {
          setError(
            error.message ||
              "Gallery data load nahi ho saka."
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


  const activeProperties =
    properties.filter(
      (property) =>
        property.is_active !== false &&
        property.status !== "HIDDEN"
    );


  const activePropertyIds =
    new Set(
      activeProperties.map(
        (property) => property.id
      )
    );


  const visibleImages =
    images.filter(
      (image) =>
        activePropertyIds.has(
          image.villa_id
        )
    );


  return (
    <SettingsProvider
      settings={settings}
    >
      <FaviconUpdater />

      <Navbar />

      {error && (
        <div className="api-alert">
          {error}
        </div>
      )}

      <Gallery
        images={visibleImages}
        villas={activeProperties}
        loading={loading}
      />

      <Footer />
      <WhatsAppButton />
    </SettingsProvider>
  );
}