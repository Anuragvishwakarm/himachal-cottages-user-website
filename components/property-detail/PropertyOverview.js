import {
  humanizePropertyType,
} from "../../lib/property";


export default function PropertyOverview({
  property,
}) {
  const details = [
    {
      label: "Property category",
      value:
        property.property_category
          ?.replaceAll("_", " ") ||
        "—",
    },
    {
      label: "Property type",
      value: humanizePropertyType(
        property.property_type
      ),
    },
    {
      label: "Built-up area",
      value: property.area_sqft
        ? `${property.area_sqft} sq ft`
        : "On request",
    },
    {
      label: "Bedrooms",
      value:
        property.bedrooms ?? "—",
    },
    {
      label: "Bathrooms",
      value:
        property.bathrooms ?? "—",
    },
    {
      label: "Current status",
      value: property.status,
    },
  ];

  return (
    <section
      id="overview"
      className="property-detail-section"
    >
      <div className="property-detail-section-head">
        <span>About the property</span>
        <h2>
          A complete overview of this
          property
        </h2>
      </div>

      <div className="property-overview-layout">
        <div className="property-overview-description">
          <p>
            {property.description ||
              property.short_description ||
              "Detailed property information is available on request."}
          </p>

          {property.address && (
            <div className="property-overview-address">
              <small>
                Property address
              </small>
              <strong>
                {property.address}
              </strong>
            </div>
          )}
        </div>

        <div className="property-overview-specs">
          {details.map((detail) => (
            <div key={detail.label}>
              <span>
                {detail.label}
              </span>
              <strong>
                {detail.value}
              </strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}