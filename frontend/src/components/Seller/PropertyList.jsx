import { propertyAPI } from '../../services/api';

const PropertyList = ({ properties, onEdit, onDelete }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await propertyAPI.deleteProperty(id);
        onDelete();
      } catch (error) {
        console.error('Error deleting property:', error);
        alert('Failed to delete property');
      }
    }
  };

  if (properties.length === 0) {
    return (
      <div className="card">
        <p>No properties yet. Add your first property to get started!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>My Properties</h2>
      <div className="grid grid-2">
        {properties.map((property) => (
          <div key={property._id} className="card">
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
              {property.address.city}, {property.address.state}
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
            <p style={{ marginBottom: '15px' }}>
              Status: {property.available ? (
                <span style={{ color: 'green' }}>Available</span>
              ) : (
                <span style={{ color: 'red' }}>Not Available</span>
              )}
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={() => onEdit(property)}
                style={{ flex: 1 }}
              >
                Edit
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(property._id)}
                style={{ flex: 1 }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertyList;

