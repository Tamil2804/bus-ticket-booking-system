import React, { useState } from 'react';
import { Bus } from '@/data/buses';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { CheckCircle, Clock, WifiIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from '@/contexts/AuthContext';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import PaymentProcess from './PaymentProcess';
import { useIsMobile } from '@/hooks/use-mobile';

interface BusCardProps {
  bus: Bus;
}

const BusCard: React.FC<BusCardProps> = ({ bus }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [showPayment, setShowPayment] = useState(false);
  const { toast } = useToast();
  const { currentUser } = useAuth();
  const isMobile = useIsMobile();

  const availableSeats = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3'];
  const bookedSeats = ['A2', 'B3']; // Example of already booked seats
  
  const toggleSeat = (seat: string) => {
    if (bookedSeats.includes(seat)) return;
    
    setSelectedSeats(prev => 
      prev.includes(seat) 
        ? prev.filter(s => s !== seat) 
        : [...prev, seat]
    );
  };

  // Calculate journey duration based on departure and arrival times
  const calculateDuration = () => {
    const depParts = bus.departureTime.split(':').map(Number);
    const arrParts = bus.arrivalTime.split(':').map(Number);
    
    let depHours = depParts[0];
    let depMinutes = depParts[1];
    let arrHours = arrParts[0];
    let arrMinutes = arrParts[1];
    
    // Handle overnight journeys
    if (arrHours < depHours) {
      arrHours += 24; // Add 24 hours if arrival is next day
    }
    
    const totalDepMinutes = depHours * 60 + depMinutes;
    const totalArrMinutes = arrHours * 60 + arrMinutes;
    const durationMinutes = totalArrMinutes - totalDepMinutes;
    
    const hours = Math.floor(durationMinutes / 60);
    const minutes = durationMinutes % 60;
    
    return `${hours}h ${minutes}m`;
  };

  const continueToPayment = () => {
    if (!currentUser) {
      toast({
        variant: "destructive",
        title: "Login Required",
        description: "Please login to book tickets"
      });
      return;
    }

    if (selectedSeats.length === 0) {
      toast({
        variant: "destructive",
        title: "No Seats Selected",
        description: "Please select at least one seat to continue"
      });
      return;
    }
    
    setShowPayment(true);
  };
  
  const handleBookingSuccess = () => {
    setIsBookingOpen(false);
    setShowPayment(false);
    setSelectedSeats([]);
  };
  
  const closePayment = () => {
    setShowPayment(false);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow border-l-4 border-l-route-primary">
      <CardContent className="p-0">
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between">
            <div className="mb-4 lg:mb-0">
              <h3 className="text-xl font-bold text-route-primary">{bus.name}</h3>
              <div className="flex items-center mt-1 text-gray-500 text-sm">
                <span>{bus.type}</span>
                <span className="mx-2">•</span>
                <span>{bus.seats.total} seats</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 lg:text-right">
              <div>
                <div className="font-semibold text-lg">{bus.departureTime}</div>
                <div className="text-gray-500">{bus.from}</div>
              </div>
              
              <div className="flex items-center px-4">
                <div className="w-full h-[1px] bg-gray-300 relative">
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-white px-2 text-xs text-gray-500">
                    {calculateDuration()}
                  </div>
                </div>
              </div>
              
              <div>
                <div className="font-semibold text-lg">{bus.arrivalTime}</div>
                <div className="text-gray-500">{bus.to}</div>
              </div>
            </div>
          </div>
          
          <Separator className="my-4" />
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
            <div className="flex flex-wrap gap-2 mb-4 lg:mb-0">
              {bus.amenities.map((amenity, index) => (
                <Badge key={index} variant="outline" className="bg-route-light text-route-primary">
                  {amenity}
                </Badge>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="text-right">
                <div className="font-bold text-xl text-route-primary">₹{bus.price}</div>
                <div className="text-xs text-gray-500">per person</div>
              </div>
              
              <Button 
                className="bg-route-secondary hover:bg-route-accent text-white"
                onClick={() => setIsBookingOpen(true)}
              >
                Select Seats
              </Button>
            </div>
          </div>
        </div>
      </CardContent>

      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className={`${isMobile ? 'max-w-[95%] p-4' : 'sm:max-w-lg w-full p-6'}`}>
          {!showPayment ? (
            <>
              <DialogHeader>
                <DialogTitle>Select Seats</DialogTitle>
                <DialogDescription>
                  {bus.name} - {bus.from} to {bus.to}
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-3 gap-3 py-4">
                {availableSeats.map((seat) => (
                  <div
                    key={seat}
                    onClick={() => toggleSeat(seat)}
                    className={`
                      p-3 rounded-md border text-center cursor-pointer transition
                      ${bookedSeats.includes(seat) 
                        ? 'bg-gray-200 border-gray-300 text-gray-500 cursor-not-allowed'
                        : selectedSeats.includes(seat)
                          ? 'bg-route-primary text-white border-route-primary' 
                          : 'hover:border-route-primary hover:text-route-primary'
                      }
                    `}
                  >
                    {seat}
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Selected: {selectedSeats.length} seat(s)</p>
                  <p className="text-sm text-gray-500">Total: ₹{selectedSeats.length * bus.price}</p>
                </div>
                <Button 
                  className="bg-route-secondary hover:bg-route-accent text-white"
                  onClick={continueToPayment}
                  disabled={selectedSeats.length === 0}
                >
                  Continue
                </Button>
              </div>
            </>
          ) : (
            <div className="w-full">
              <PaymentProcess 
                busName={bus.name}
                from={bus.from}
                to={bus.to}
                date={new Date().toLocaleDateString()}
                seats={selectedSeats}
                price={bus.price}
                busId={bus.id}
                onClose={closePayment}
                onSuccess={handleBookingSuccess}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default BusCard;
