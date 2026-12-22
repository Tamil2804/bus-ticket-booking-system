
import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import SearchForm from '@/components/SearchForm';
import BusList from '@/components/BusList';
import SmartPicks from '@/components/SmartPicks';
import Footer from '@/components/Footer';
import { buses } from '@/data/buses';
import { Bus } from '@/data/buses';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

const Buses = () => {
  const [filteredBuses, setFilteredBuses] = useState<Bus[]>(buses);
  const [searchPerformed, setSearchPerformed] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const busTypes = ["AC", "Non-AC", "Sleeper", "Semi-Sleeper"];

  const handleSearch = (from: string, to: string, date: Date | undefined) => {
    console.log('Searching from:', from, 'to:', to, 'on:', date);
    
    // Filter buses based on search criteria
    const results = buses.filter(bus => 
      bus.from.toLowerCase() === from.toLowerCase() && 
      bus.to.toLowerCase() === to.toLowerCase()
    );
    
    setFilteredBuses(results);
    setSearchPerformed(true);
    
    // Reset filters
    setPriceRange([0, 1500]);
    setSelectedTypes([]);
  };

  const handleTypeChange = (type: string) => {
    setSelectedTypes(prevTypes =>
      prevTypes.includes(type)
        ? prevTypes.filter(t => t !== type)
        : [...prevTypes, type]
    );
  };

  const applyFilters = () => {
    let result = [...buses];
    
    // Apply price filter
    result = result.filter(
      bus => bus.price >= priceRange[0] && bus.price <= priceRange[1]
    );
    
    // Apply bus type filter
    if (selectedTypes.length > 0) {
      result = result.filter(bus => 
        selectedTypes.includes(bus.type)
      );
    }
    
    setFilteredBuses(result);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-grow">
        <section className="bg-gradient-to-r from-route-light to-blue-50 py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <SearchForm onSearch={handleSearch} />
            </div>
          </div>
        </section>
        
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-route-primary mb-6">Filters</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium text-route-dark mb-3">Price Range</h4>
                      <Slider 
                        defaultValue={[0, 1500]}
                        max={1500}
                        step={50}
                        value={priceRange}
                        onValueChange={setPriceRange}
                        className="mb-2"
                      />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>₹{priceRange[0]}</span>
                        <span>₹{priceRange[1]}</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-route-dark mb-3">Bus Type</h4>
                      <div className="space-y-2">
                        {busTypes.map((type) => (
                          <div key={type} className="flex items-center">
                            <Checkbox 
                              id={`type-${type}`}
                              checked={selectedTypes.includes(type)}
                              onCheckedChange={() => handleTypeChange(type)}
                              className="border-route-primary text-route-primary"
                            />
                            <label 
                              htmlFor={`type-${type}`}
                              className="ml-2 text-gray-700"
                            >
                              {type}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button 
                      onClick={applyFilters}
                      className="w-full bg-route-primary hover:bg-route-dark text-white"
                    >
                      Apply Filters
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Bus List */}
            <div className="lg:col-span-3">
              <SmartPicks buses={filteredBuses} />
              <BusList buses={filteredBuses} searchPerformed={searchPerformed} />
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Buses;
