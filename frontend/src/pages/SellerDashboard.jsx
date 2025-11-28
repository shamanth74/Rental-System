import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { propertyAPI } from '../services/api';
import PropertyForm from '../components/Seller/PropertyForm';
import PropertyList from '../components/Seller/PropertyList';

const SellerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  useEffect(() => {
    if (user?.role !== 'seller') {
      navigate(`/${user?.role}/dashboard`);
      return;
    }
    fetchProperties();
  }, [user]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await propertyAPI.getMyProperties();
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

  const handleEdit = (property) => {
    setEditingProperty(property);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProperty(null);
    fetchProperties();
  };

  if (loading) {
    return <div className="container" style={{ padding: '20px' }}>Loading...</div>;
  }

  return (
    <div className="container" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1>Seller Dashboard</h1>
          <p>Welcome, {user?.name}!</p>
        </div>
        <div>
          <button className="btn btn-primary" onClick={() => setShowForm(true)} style={{ marginRight: '10px' }}>
            Add Property
          </button>
          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {showForm && (
        <PropertyForm
          property={editingProperty}
          onClose={handleFormClose}
          onSuccess={handleFormClose}
        />
      )}

      <PropertyList
        properties={properties}
        onEdit={handleEdit}
        onDelete={fetchProperties}
      />
    </div>
  );
};

export default SellerDashboard;

