const PropertyCard = ({ property }) => {
  return (
    <div className="card" style={{ cursor: 'pointer' }}>
      {property.images && property.images.length > 0 && (
        <img
          src={`http://localhost:5000/uploads/${property.images[0]}`}
          alt={property.title}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '5px',
            marginBottom: '15px',
          }}
        />
      )}
      <h3>{property.title}</h3>
      <p style={{ color: '#666', marginBottom: '10px' }}>
        {property.address.street}, {property.address.city}, {property.address.state} {property.address.zipCode}
      </p>
      <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#007bff', marginBottom: '10px' }}>
        ${property.price}/month
      </p>
      <p style={{ marginBottom: '10px' }}>
        {property.bedrooms} bed, {property.bathrooms} bath • {property.area} sq ft
      </p>
      <p style={{ marginBottom: '10px' }}>
        Type: {property.propertyType}
      </p>
      {property.amenities && property.amenities.length > 0 && (
        <p style={{ marginBottom: '10px', fontSize: '14px', color: '#666' }}>
          Amenities: {property.amenities.join(', ')}
        </p>
      )}
      <p style={{ marginBottom: '10px' }}>
        {property.available ? (
          <span style={{ color: 'green', fontWeight: 'bold' }}>Available</span>
        ) : (
          <span style={{ color: 'red', fontWeight: 'bold' }}>Not Available</span>
        )}
      </p>
      {property.seller && (
        <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>
          Contact: {property.seller.name} • {property.seller.email}
          {property.seller.phone && ` • ${property.seller.phone}`}
        </p>
      )}
    </div>
  );
};

export default PropertyCard;

