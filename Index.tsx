
import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import SearchForm from '@/components/SearchForm';
import BusList from '@/components/BusList';
import PromoSection from '@/components/PromoSection';
import Footer from '@/components/Footer';
import { buses } from '@/data/buses';
import { Bus } from '@/data/buses';

const Index = () => {
  const [filteredBuses, setFilteredBuses] = useState<Bus[]>([]);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const handleSearch = (from: string, to: string, date: Date | undefined) => {
    console.log('Searching from:', from, 'to:', to, 'on:', date);
    
    // Filter buses based on search criteria
    const results = buses.filter(bus => 
      bus.from.toLowerCase() === from.toLowerCase() && 
      bus.to.toLowerCase() === to.toLowerCase()
    );
    
    setFilteredBuses(results);
    setSearchPerformed(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero section with search form */}
        <section className="bg-gradient-to-r from-route-light to-blue-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h1 className="text-4xl md:text-5xl font-bold text-route-primary mb-4">
                Book Your Bus Tickets with Ease
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Discover comfortable, reliable, and affordable bus journeys to your favorite destinations.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <SearchForm onSearch={handleSearch} />
            </div>
          </div>
        </section>
        
        {/* Bus List Section */}
        <section className="container mx-auto px-4 py-8">
          <BusList buses={filteredBuses} searchPerformed={searchPerformed} />
        </section>
        
        {/* Promotional Section */}
        {!searchPerformed && (
  <section className="container mx-auto px-4">
    <PromoSection />
  </section>
)}

      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
