"use client";

import { useState } from "react";

import {
  getMediaUrl,
  handleImageError,
  VILLA_FALLBACK_IMAGE,
} from "../../lib/media";


export default function PropertyGallery({
  title,
  images = [],
  featured = false,
}) {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const currentImage =
    images[activeIndex] || null;

  return (
    <div className="property-detail-gallery">
      <div className="property-detail-main-image">
        <img
          src={
            currentImage
              ? getMediaUrl(
                  currentImage.image_url,
                  VILLA_FALLBACK_IMAGE
                )
              : VILLA_FALLBACK_IMAGE
          }
          alt={
            currentImage?.alt_text ||
            title
          }
          onError={(event) =>
            handleImageError(
              event,
              VILLA_FALLBACK_IMAGE
            )
          }
        />

        {featured && (
          <span className="property-detail-featured">
            Featured Property
          </span>
        )}

        <span className="property-detail-image-count">
          {images.length
            ? `${activeIndex + 1} / ${images.length}`
            : "No gallery"}
        </span>
      </div>

      {images.length > 1 && (
        <div className="property-detail-thumbnails">
          {images.map((image, index) => (
            <button
              key={image.id}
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
              <img
                src={getMediaUrl(
                  image.image_url,
                  VILLA_FALLBACK_IMAGE
                )}
                alt={
                  image.alt_text ||
                  title
                }
                onError={(event) =>
                  handleImageError(
                    event,
                    VILLA_FALLBACK_IMAGE
                  )
                }
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}