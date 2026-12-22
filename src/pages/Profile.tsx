
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { LogOut, User } from 'lucide-react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface Booking {
  id: string;
  busId: string;
  busName: string;
  from: string;
  to: string;
  date: string;
  seats: string[];
  totalAmount: number;
}

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    const fetchBookings = async () => {
      try {
        const q = query(
          collection(db, 'bookings'), 
          where('userId', '==', currentUser.uid)
        );
        
        const querySnapshot = await getDocs(q);
        const bookingsData: Booking[] = [];
        
        querySnapshot.forEach((doc) => {
          bookingsData.push({ id: doc.id, ...doc.data() } as Booking);
        });
        
        setBookings(bookingsData);
      } catch (error) {
        console.error("Error fetching bookings:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load your bookings. Please try again.",
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchBookings();
  }, [currentUser, navigate, toast]);
  
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error("Logout error:", error);
    }
  };
  
  if (!currentUser) return null;
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-route-primary">My Profile</CardTitle>
                <CardDescription>Manage your account information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className="h-24 w-24 rounded-full bg-route-light flex items-center justify-center">
                    <User className="h-12 w-12 text-route-primary" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-medium text-lg">{currentUser.displayName}</h3>
                    <p className="text-gray-500">{currentUser.email}</p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="border-route-primary text-route-primary hover:bg-route-light w-full"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-route-primary">My Bookings</CardTitle>
                <CardDescription>View your recent bus bookings</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">
                    <p>Loading your bookings...</p>
                  </div>
                ) : bookings.length > 0 ? (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="border rounded-md p-4">
                        <div className="flex justify-between">
                          <div>
                            <h4 className="font-medium">{booking.busName}</h4>
                            <p className="text-sm text-gray-500">{booking.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-route-primary">₹{booking.totalAmount}</p>
                            <p className="text-xs text-gray-500">
                              {booking.seats.length} {booking.seats.length === 1 ? 'seat' : 'seats'}
                            </p>
                          </div>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex justify-between text-sm">
                          <div>
                            <p className="font-medium">From: {booking.from}</p>
                            <p className="font-medium">To: {booking.to}</p>
                          </div>
                          <div className="text-right">
                            <p>Seats: {booking.seats.join(', ')}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">You haven't made any bookings yet.</p>
                    <Button 
                      className="mt-4 bg-route-primary hover:bg-route-dark text-white"
                      onClick={() => navigate('/')}
                    >
                      Search Buses
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Profile;
