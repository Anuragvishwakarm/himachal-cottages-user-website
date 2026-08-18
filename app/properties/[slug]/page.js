"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import Link from "next/link";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Scheduler from "../../../components/Scheduler";
import WhatsAppButton from "../../../components/WhatsAppButton";
import FaviconUpdater from "../../../components/FaviconUpdater";

import {
  SettingsProvider,
} from "../../../components/SettingsProvider";

import PropertyHero from "../../../components/property-detail/PropertyHero";
import PropertyOverview from "../../../components/property-detail/PropertyOverview";
import PropertyAmenities from "../../../components/property-detail/PropertyAmenities";
import PropertyFloorPlans from "../../../components/property-detail/PropertyFloorPlans";
import PropertyLocation from "../../../components/property-detail/PropertyLocation";
import PropertyNearbyPlaces from "../../../components/property-detail/PropertyNearbyPlaces";
import SimilarProperties from "../../../components/property-detail/SimilarProperties";

import { api } from "../../../lib/api";


export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();

  const slug = params?.slug;

  const [property, setProperty] =
    useState(null);

  const [settings, setSettings] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [
    schedulerOpen,
    setSchedulerOpen,
  ] = useState(false);


  useEffect(() => {
    if (!slug) {
      return;
    }

    let active = true;

    setLoading(true);
    setError("");

    Promise.all([
      api.villaDetail(slug),
      api.settings(),
    ])
      .then(
        ([
          propertyResponse,
          settingsResponse,
        ]) => {
          if (!active) {
            return;
          }

          setProperty(
            propertyResponse || null
          );

          setSettings(
            settingsResponse || null
          );
        }
      )
      .catch((error) => {
        if (!active) {
          return;
        }

        setError(
          error.message ||
            "Property details load nahi ho sake."
        );
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);


  useEffect(() => {
    document.body.style.overflow =
      schedulerOpen
        ? "hidden"
        : "";

    return () => {
      document.body.style.overflow =
        "";
    };
  }, [schedulerOpen]);


  function openScheduler() {
    setSchedulerOpen(true);
  }


  function openEnquiryPage() {
    const query =
      property?.id
        ? `?property_id=${property.id}`
        : "";

    router.push(
      `/contact${query}`
    );
  }


  if (loading) {
    return (
      <div className="property-detail-loader">
        <div />

        <p>
          Loading property details…
        </p>
      </div>
    );
  }


  if (error || !property) {
    return (
      <div className="property-detail-error">
        <span>
          Property unavailable
        </span>

        <h1>
          This property could not be found
        </h1>

        <p>
          {error ||
            "The requested property is currently unavailable."}
        </p>

        <Link href="/properties">
          Browse all properties
        </Link>
      </div>
    );
  }


  const hasAmenities =
    Array.isArray(
      property.amenities
    ) &&
    property.amenities.length > 0;

  const hasFloorPlans =
    Array.isArray(
      property.floor_plans
    ) &&
    property.floor_plans.length > 0;

  const hasNearbyPlaces =
    Array.isArray(
      property.nearby_places
    ) &&
    property.nearby_places.length > 0;

  const similarProperties =
    Array.isArray(
      property.similar_villas
    )
      ? property.similar_villas
      : [];


  return (
    <SettingsProvider
      settings={settings}
    >
      <FaviconUpdater />

      <Navbar
        onSchedule={
          openScheduler
        }
      />

      <main className="property-detail-page">
        <PropertyHero
          property={property}
          settings={settings}
          onSchedule={
            openScheduler
          }
          onEnquiry={
            openEnquiryPage
          }
        />

        <nav
          className="property-detail-anchor-nav"
          aria-label="Property sections"
        >
          <a href="#overview">
            Overview
          </a>

          {hasAmenities && (
            <a href="#amenities">
              Amenities
            </a>
          )}

          {hasFloorPlans && (
            <a href="#floor-plans">
              Floor Plans
            </a>
          )}

          {property.location && (
            <a href="#location">
              Location
            </a>
          )}

          {hasNearbyPlaces && (
            <a href="#nearby">
              Travel & Essentials
            </a>
          )}
        </nav>

        <PropertyOverview
          property={property}
        />

        {hasAmenities && (
          <PropertyAmenities
            amenities={
              property.amenities
            }
          />
        )}

        {hasFloorPlans && (
          <PropertyFloorPlans
            floorPlans={
              property.floor_plans
            }
          />
        )}

        {property.location && (
          <PropertyLocation
            location={
              property.location
            }
            propertyAddress={
              property.address
            }
          />
        )}

        {hasNearbyPlaces && (
          <PropertyNearbyPlaces
            places={
              property.nearby_places
            }
          />
        )}

        {similarProperties.length >
          0 && (
          <SimilarProperties
            properties={
              similarProperties
            }
          />
        )}
      </main>

      <Footer />

      <WhatsAppButton />

      <Scheduler
        isOpen={
          schedulerOpen
        }
        onClose={() =>
          setSchedulerOpen(false)
        }
        villas={[
          property,
        ]}
        selectedVilla={
          property
        }
      />
    </SettingsProvider>
  );
}