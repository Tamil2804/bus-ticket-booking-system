
import React from 'react';
import { Bus } from '@/data/buses';
import BusCard from '@/components/BusCard';
import { AlertCircle } from 'lucide-react';

interface BusListProps {
  buses: Bus[];
  searchPerformed: boolean;
}

const BusList: React.FC<BusListProps> = ({ buses, searchPerformed }) => {
  if (!searchPerformed) {
    return null;
  }

  if (buses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-lg mt-6 border border-gray-200">
        <AlertCircle className="h-12 w-12 text-route-primary mb-2" />
        <h3 className="text-xl font-semibold text-route-dark mb-2">No Buses Found</h3>
        <p className="text-gray-500 text-center">
          We couldn't find any buses matching your search criteria. Please try different dates or locations.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-route-primary">Available Buses</h2>
        <span className="text-gray-600">{buses.length} buses found</span>
      </div>
      
      <div className="space-y-4">
        {buses.map((bus) => (
          <BusCard key={bus.id} bus={bus} />
        ))}
      </div>
    </div>
  );
};

export default BusList;
