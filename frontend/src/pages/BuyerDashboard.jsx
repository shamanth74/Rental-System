import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { propertyAPI } from '../services/api';
import PropertyCard from '../components/Buyer/PropertyCard';
import PropertyFilters from '../components/Buyer/PropertyFilters';

const BuyerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: '',
    state: '',
    propertyType: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    available: 'true',
  });

  useEffect(() => {
    if (user?.role !== 'buyer') {
      navigate(`/${user?.role}/dashboard`);
      return;
    }
    fetchProperties();
  }, [user, filters]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const params = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      );
      const response = await propertyAPI.getProperties(params);
      setProperties(response.data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  if (loading) {
    return <div className="container" style={{ padding: '20px' }}>Loading...</div>;
  }

  return (
    <div className="container" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1>Buyer Dashboard</h1>
          <p>Welcome, {user?.name}!</p>
        </div>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <PropertyFilters filters={filters} onFilterChange={handleFilterChange} />

      <div className="grid grid-3">
        {properties.length === 0 ? (
          <p>No properties found. Try adjusting your filters.</p>
        ) : (
          properties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))
        )}
      </div>
    </div>
  );
};

export default BuyerDashboard;

