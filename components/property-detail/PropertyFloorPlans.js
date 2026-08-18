"use client";

import { useState } from "react";

import {
  getMediaUrl,
  handleImageError,
  VILLA_FALLBACK_IMAGE,
} from "../../lib/media";


export default function PropertyFloorPlans({
  floorPlans = [],
}) {
  const [activeIndex, setActiveIndex] =
    useState(0);

  if (!floorPlans.length) {
    return null;
  }

  const current =
    floorPlans[activeIndex];

  return (
    <section
      id="floor-plans"
      className="property-detail-section"
    >
      <div className="property-detail-section-head">
        <span>Floor-wise planning</span>

        <h2>
          Explore layouts and room
          distribution
        </h2>
      </div>

      <div className="property-floor-tabs">
        {floorPlans.map(
          (floorPlan, index) => (
            <button
              key={floorPlan.id}
              type="button"
              className={
                index === activeIndex
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveIndex(index)
              }
            >
              {floorPlan.floor_name ||
                floorPlan.title}
            </button>
          )
        )}
      </div>

      <div className="property-floor-layout">
        <div className="property-floor-information">
          <small>
            {current.floor_name ||
              "Floor plan"}
          </small>

          <h3>{current.title}</h3>

          <p>
            {current.description ||
              "Detailed room planning and floor information."}
          </p>

          <div className="property-floor-stats">
            <div>
              <strong>
                {current.area_sqft ??
                  "—"}
              </strong>
              <span>sq ft</span>
            </div>

            <div>
              <strong>
                {current.bedrooms ??
                  "—"}
              </strong>
              <span>bedrooms</span>
            </div>

            <div>
              <strong>
                {current.bathrooms ??
                  "—"}
              </strong>
              <span>bathrooms</span>
            </div>

            <div>
              <strong>
                {current.balconies ??
                  "—"}
              </strong>
              <span>balconies</span>
            </div>
          </div>

          {current.pdf_url && (
            <a
              href={getMediaUrl(
                current.pdf_url
              )}
              target="_blank"
              rel="noreferrer"
              className="property-detail-outline-btn"
            >
              Download PDF Plan
            </a>
          )}
        </div>

        <div className="property-floor-image">
          {current.image_url ? (
            <img
              src={getMediaUrl(
                current.image_url,
                VILLA_FALLBACK_IMAGE
              )}
              alt={current.title}
              onError={(event) =>
                handleImageError(
                  event,
                  VILLA_FALLBACK_IMAGE
                )
              }
            />
          ) : (
            <div className="property-empty-visual">
              Floor plan image not
              available
            </div>
          )}
        </div>
      </div>
    </section>
  );
}