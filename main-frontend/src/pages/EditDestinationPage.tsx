import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DestinationForm from '../components/destinations/DestinationForm';
import { getDestinationById, updateDestination } from '../services/tripService';
import { Destination } from '../types';
import Button from '../components/common/Button';

const EditDestinationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  useEffect(() => {
    if (!id) return;
    
    const destinationData = getDestinationById(id);
    if (!destinationData) {
      navigate('/destinations');
      return;
    }
    
    setDestination(destinationData);
    setLoading(false);
  }, [id, navigate]);
  
  const handleSubmit = async (destinationData: Omit<Destination, 'id'>) => {
    if (!id) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const updatedDestination = updateDestination(id, destinationData);
      if (updatedDestination) {
        navigate(`/destinations/${id}`);
      } else {
        throw new Error('Failed to update destination');
      }
    } catch (error) {
      console.error('Error updating destination:', error);
      setIsSubmitting(false);
    }
  };
  
  const handleCancel = () => {
    navigate(`/destinations/${id}`);
  };
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  if (!destination) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Destination not found</h2>
        <Button variant="primary" onClick={() => navigate('/destinations')}>
          Return to Destinations
        </Button>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Button
            variant="outline"
            size="sm"
            icon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate(`/destinations/${id}`)}
          >
            Back to Destination
          </Button>
        </div>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-teal-600 to-teal-500 px-6 py-4">
            <h1 className="text-2xl font-bold text-white">Edit Destination</h1>
          </div>
          
          <div className="p-6">
            <DestinationForm
              initialData={destination}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditDestinationPage;