"use client";

export default function PropertyAmenities({
  amenities = [],
}) {
  if (!amenities.length) {
    return null;
  }

  return (
    <section
      id="amenities"
      className="property-amenity-section"
    >
      <div className="property-container">

        <div className="property-amenity-header">

          <div>

            <span className="section-tag">
              Premium Lifestyle
            </span>

            <h2>
              Premium Amenities
              <br />
              Crafted For Luxury Living
            </h2>

          </div>

          <div className="property-amenity-summary">

            <div className="summary-box">
              <strong>{amenities.length}</strong>
              <span>Total Amenities</span>
            </div>

            <p>
              Every property comes with carefully selected
              premium facilities that improve lifestyle,
              comfort and long-term value.
            </p>

          </div>

        </div>


        <div className="property-amenity-grid">

          {amenities.map((amenity) => (

            <article
              key={amenity.id}
              className="property-amenity-card"
            >

              <div className="amenity-top">

                <div className="amenity-icon">
                  {amenity.icon || "✦"}
                </div>

                <span className="amenity-badge">
                  Included
                </span>

              </div>


              <h3>{amenity.name}</h3>

              <p>
                {amenity.description ||
                  "Premium feature included with this property."}
              </p>

              <div className="amenity-footer">

                <span>
                  ✔ Included with Property
                </span>

              </div>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
}