
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { Bus as BusIcon, Ticket, Menu, User, X } from "lucide-react";
import { useAuth } from '@/contexts/AuthContext';

const Navigation: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto flex items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <BusIcon className="h-8 w-8 text-route-primary" />
          <span className="text-2xl font-bold text-route-primary">Friends Bus</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="text-route-primary hover:text-route-dark font-medium">Home</Link>
          <Link to="/buses" className="text-route-primary hover:text-route-dark font-medium">Buses</Link>
          {currentUser && (
            <Link to="/profile" className="text-route-primary hover:text-route-dark font-medium">My Bookings</Link>
          )}
          <Link to="/offers" className="text-route-primary hover:text-route-dark font-medium">Offers</Link>
          <Link to="/contact" className="text-route-primary hover:text-route-dark font-medium">Contact</Link>
        </div>
        
        {/* Auth Buttons - Desktop */}
        <div className="hidden md:flex space-x-2">
          {currentUser ? (
            <Button 
              className="bg-route-primary hover:bg-route-dark text-white"
              onClick={() => { window.location.href = '/profile'; }}
            >
              <User className="h-4 w-4 mr-2" />
              My Account
            </Button>
          ) : (
            <>
              <Button 
                variant="outline" 
                className="border-route-primary text-route-primary hover:bg-route-light"
                onClick={() => { window.location.href = '/login'; }}
              >
                Login
              </Button>
              <Button 
                className="bg-route-primary hover:bg-route-dark text-white"
                onClick={() => { window.location.href = '/signup'; }}
              >
                Sign Up
              </Button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <Button variant="ghost" onClick={toggleMobileMenu} className="p-2">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 py-4 bg-white border-t">
          <div className="flex flex-col space-y-3">
            <Link 
              to="/" 
              className="text-route-primary hover:text-route-dark font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/buses" 
              className="text-route-primary hover:text-route-dark font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Buses
            </Link>
            {currentUser && (
              <Link 
                to="/profile" 
                className="text-route-primary hover:text-route-dark font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                My Bookings
              </Link>
            )}
            <Link 
              to="/offers" 
              className="text-route-primary hover:text-route-dark font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Offers
            </Link>
            <Link 
              to="/contact" 
              className="text-route-primary hover:text-route-dark font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            
            <div className="pt-2 border-t">
              {currentUser ? (
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-route-primary hover:bg-route-dark text-white"
                    onClick={() => { 
                      setMobileMenuOpen(false);
                      window.location.href = '/profile'; 
                    }}
                  >
                    <User className="h-4 w-4 mr-2" />
                    My Account
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full border-route-primary text-route-primary hover:bg-route-light"
                    onClick={() => { 
                      setMobileMenuOpen(false);
                      window.location.href = '/login'; 
                    }}
                  >
                    Login
                  </Button>
                  <Button 
                    className="w-full bg-route-primary hover:bg-route-dark text-white"
                    onClick={() => { 
                      setMobileMenuOpen(false);
                      window.location.href = '/signup'; 
                    }}
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
