
import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Ticket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { doc, updateDoc, arrayUnion, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface OfferItem {
  id: string;
  title: string;
  code: string;
  description: string;
  discount: string;
  validUntil: string;
}

const offersList: OfferItem[] = [
  {
    id: 'offer-001',
    title: 'New User Special',
    code: 'NEWUSER25',
    description: 'Get 25% off on your first booking with Friends Bus',
    discount: '25% off',
    validUntil: '2025-06-30'
  },
  {
    id: 'offer-002',
    title: 'Weekend Getaway',
    code: 'WEEKEND15',
    description: 'Save 15% on all weekend bus trips',
    discount: '15% off',
    validUntil: '2025-05-31'
  },
  {
    id: 'offer-003',
    title: 'Family Package',
    code: 'FAMILY4',
    description: 'Book 3 tickets and get the 4th one free',
    discount: '1 free ticket',
    validUntil: '2025-07-15'
  },
  {
    id: 'offer-004',
    title: 'Early Bird',
    code: 'EARLY20',
    description: 'Book 30 days in advance and get 20% discount',
    discount: '20% off',
    validUntil: '2025-12-31'
  }
];

const Offers = () => {
  const { toast } = useToast();
  const { currentUser } = useAuth();

  const handleAvailOffer = async (offer: OfferItem) => {
    if (!currentUser) {
      toast({
        variant: "destructive",
        title: "Login Required",
        description: "Please login to avail this offer"
      });
      return;
    }

    try {
      // Check if the user has a profile document
      const userRef = doc(db, "users", currentUser.uid);
      const userDoc = await getDoc(userRef);

      // Add the offer to the user's profile
      if (userDoc.exists()) {
        await updateDoc(userRef, {
          availedOffers: arrayUnion({
            id: offer.id,
            code: offer.code,
            title: offer.title,
            availedAt: new Date().toISOString()
          })
        });
      } else {
        // If user doc doesn't exist, create it
        await setDoc(userRef, {
          uid: currentUser.uid,
          name: currentUser.displayName || "",
          email: currentUser.email || "",
          availedOffers: [{
            id: offer.id,
            code: offer.code,
            title: offer.title,
            availedAt: new Date().toISOString()
          }]
        });
      }

      toast({
        title: "Offer Applied Successfully!",
        description: `You've successfully availed the ${offer.title} offer. Use code: ${offer.code} during checkout.`,
      });
    } catch (error) {
      console.error("Error availing offer:", error);
      toast({
        variant: "destructive",
        title: "Failed to Apply Offer",
        description: "An error occurred. Please try again."
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-route-primary mb-2">Special Offers</h1>
          <p className="text-gray-600">
            Take advantage of these exclusive deals and save on your next journey with Friends Bus.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offersList.map((offer) => (
            <Card key={offer.id} className="overflow-hidden border-t-4 border-t-route-secondary hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-route-primary">{offer.title}</h3>
                    <p className="text-route-secondary font-semibold mt-1">{offer.discount}</p>
                  </div>
                  <Ticket className="h-10 w-10 text-route-secondary" />
                </div>
                
                <div className="mb-4">
                  <p className="text-gray-600">{offer.description}</p>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-md flex justify-between items-center mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Promo code:</p>
                    <p className="font-bold text-route-dark">{offer.code}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Valid until:</p>
                    <p className="text-sm text-route-dark">{offer.validUntil}</p>
                  </div>
                </div>

                <Button 
                  className="w-full bg-route-secondary hover:bg-route-accent text-white"
                  onClick={() => handleAvailOffer(offer)}
                >
                  Avail Offer
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Offers;
