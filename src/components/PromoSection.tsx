
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Clock, Award, HeartHandshake } from "lucide-react";

const PromoSection: React.FC = () => {
  return (
    <div className="py-10">
      <h2 className="text-2xl font-bold text-center text-route-primary mb-8">Why Choose RouteGlide</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-t-4 border-t-route-primary hover:shadow-lg transition-shadow">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-route-light p-3 rounded-full mb-4">
              <ShieldCheck className="h-8 w-8 text-route-primary" />
            </div>
            <h3 className="text-lg font-semibold text-route-dark mb-2">Safe & Secure</h3>
            <p className="text-gray-600">Travel with confidence with our verified operators and secure bookings</p>
          </CardContent>
        </Card>
        
        <Card className="border-t-4 border-t-route-secondary hover:shadow-lg transition-shadow">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-amber-50 p-3 rounded-full mb-4">
              <Clock className="h-8 w-8 text-route-secondary" />
            </div>
            <h3 className="text-lg font-semibold text-route-dark mb-2">On-Time Guarantee</h3>
            <p className="text-gray-600">We value your time with our punctual departure and arrival schedules</p>
          </CardContent>
        </Card>
        
        <Card className="border-t-4 border-t-route-success hover:shadow-lg transition-shadow">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-green-50 p-3 rounded-full mb-4">
              <Award className="h-8 w-8 text-route-success" />
            </div>
            <h3 className="text-lg font-semibold text-route-dark mb-2">Premium Quality</h3>
            <p className="text-gray-600">Experience comfort and luxury with our top-rated bus operators</p>
          </CardContent>
        </Card>
        
        <Card className="border-t-4 border-t-route-accent hover:shadow-lg transition-shadow">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-orange-50 p-3 rounded-full mb-4">
              <HeartHandshake className="h-8 w-8 text-route-accent" />
            </div>
            <h3 className="text-lg font-semibold text-route-dark mb-2">Customer Support</h3>
            <p className="text-gray-600">24/7 dedicated customer service for all your travel needs</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="mt-10 bg-gradient-to-r from-route-primary to-route-dark p-8 rounded-lg text-white text-center">
        <h3 className="text-2xl font-bold mb-4">Save 15% on your first booking!</h3>
        <p className="mb-2">Use code <Badge variant="outline" className="bg-white text-route-primary font-bold ml-1">FIRSTRIDE</Badge></p>
        <p className="text-sm opacity-80">Valid for new users only. Terms and conditions apply.</p>
      </div>
    </div>
  );
};

export default PromoSection;
