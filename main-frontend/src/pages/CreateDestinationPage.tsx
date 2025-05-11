import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DestinationForm from '../components/destinations/DestinationForm';
import { createDestination } from '../services/tripService';
import { Destination } from '../types';
import Button from '../components/common/Button';

const CreateDestinationPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = async (destinationData: Omit<Destination, 'id'>) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newDestination = createDestination(destinationData);
      
      // Navigate to the newly created destination
      navigate(`/destinations/${newDestination.id}`);
    } catch (error) {
      console.error('Error creating destination:', error);
      setIsSubmitting(false);
    }
  };
  
  const handleCancel = () => {
    navigate('/destinations');
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Button
            variant="outline"
            size="sm"
            icon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate('/destinations')}
          >
            Back to Destinations
          </Button>
        </div>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-teal-600 to-teal-500 px-6 py-4">
            <h1 className="text-2xl font-bold text-white">Create New Destination</h1>
          </div>
          
          <div className="p-6">
            <DestinationForm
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

export default CreateDestinationPage;