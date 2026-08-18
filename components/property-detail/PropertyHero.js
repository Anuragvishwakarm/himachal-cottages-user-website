"use client";

import {
  formatPropertyPrice,
  humanizePropertyType,
} from "../../lib/property";

import PropertyGallery from "./PropertyGallery";


export default function PropertyHero({
  property,
  settings,
  onEnquiry,
  onSchedule,
}) {
  const locationText = property.location
    ? [
        property.location.city,
        property.location.state,
      ]
        .filter(Boolean)
        .join(", ")
    : property.address ||
      "Location available on request";

  return (
    <section className="property-detail-hero">
      <PropertyGallery
        title={property.title}
        images={property.images || []}
        featured={property.is_featured}
      />

      <div className="property-detail-summary">
        <div className="property-detail-breadcrumb">
          Home / Properties /{" "}
          {humanizePropertyType(
            property.property_type
          )}
        </div>

        <div className="property-detail-type-line">
          <span>
            {humanizePropertyType(
              property.property_type
            )}
          </span>

          <span
            className={`property-detail-status status-${String(
              property.status
            ).toLowerCase()}`}
          >
            {property.status}
          </span>
        </div>

        <h1>{property.title}</h1>

        <div className="property-detail-location-line">
          <span>📍</span>
          <span>{locationText}</span>
        </div>

        <p className="property-detail-intro">
          {property.short_description ||
            "A premium property designed for comfortable living, private ownership and long-term value."}
        </p>

        <div className="property-detail-price">
          {formatPropertyPrice(
            property.price
          )}
        </div>

        <div className="property-detail-facts">
          {property.area_sqft != null && (
            <div>
              <strong>
                {property.area_sqft}
              </strong>
              <span>sq ft area</span>
            </div>
          )}

          {property.bedrooms != null && (
            <div>
              <strong>
                {property.bedrooms}
              </strong>
              <span>bedrooms</span>
            </div>
          )}

          {property.bathrooms != null && (
            <div>
              <strong>
                {property.bathrooms}
              </strong>
              <span>bathrooms</span>
            </div>
          )}

          <div>
            <strong>
              {property.floor_plans?.length ||
                0}
            </strong>
            <span>floor plans</span>
          </div>
        </div>

        <div className="property-detail-actions">
          <button
            type="button"
            onClick={onSchedule}
            className="property-detail-primary-btn"
          >
            {settings?.booking_button_text ||
              "Book Site Visit"}
          </button>

          <button
            type="button"
            onClick={onEnquiry}
            className="property-detail-outline-btn"
          >
            {settings?.enquiry_button_text ||
              "Send Enquiry"}
          </button>
        </div>

        <div className="property-detail-trust-row">
          <span>✓ Private site visits</span>
          <span>✓ Detailed floor plans</span>
          <span>✓ Direct project enquiry</span>
        </div>
      </div>
    </section>
  );
}