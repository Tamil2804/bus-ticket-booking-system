import React from 'react';
import { Bus as BusIcon } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-12 pb-8 text-gray-600">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <BusIcon className="h-8 w-8 text-route-primary" />
              <span className="text-2xl font-bold text-route-primary">Friends Bus</span>
            </div>
            <p className="text-gray-600">
              Connecting destinations with comfort, safety, and reliability. Your journey, our priority.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-route-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-route-primary">Home</a></li>
              <li><a href="/buses" className="hover:text-route-primary">Buses</a></li>
              <li><a href="/bookings" className="hover:text-route-primary">My Bookings</a></li>
              <li><a href="/offers" className="hover:text-route-primary">Offers</a></li>
              <li><a href="/contact" className="hover:text-route-primary">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-route-primary mb-4">Popular Routes</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-route-primary">Bangalore to Chennai</a></li>
              <li><a href="#" className="hover:text-route-primary">Delhi to Jaipur</a></li>
              <li><a href="#" className="hover:text-route-primary">Mumbai to Pune</a></li>
              <li><a href="#" className="hover:text-route-primary">Chennai to Coimbatore</a></li>
              <li><a href="#" className="hover:text-route-primary">Hyderabad to Vijayawada</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-route-primary mb-4">Contact Us</h3>
            <address className="not-italic">
              <p>1234 Transport Avenue</p>
              <p>Transit City, TS 56789</p>
              <p className="mt-2">Email: support@friendsbus.com</p>
              <p>Phone: +91 98765 43210</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} Friends Bus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
