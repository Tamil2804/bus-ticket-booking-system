
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { BsCreditCard, BsWallet2 } from "react-icons/bs";
import { FaMoneyBill, FaTag } from "react-icons/fa";
import { Ticket } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { collection, addDoc, getDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";

interface PaymentProcessProps {
  busName: string;
  from: string;
  to: string;
  date: string;
  seats: string[];
  price: number;
  busId: string;
  onClose: () => void;
  onSuccess: () => void;
}

interface Offer {
  id: string;
  code: string;
  title: string;
  discount: string;
  description: string;
}

const PaymentProcess: React.FC<PaymentProcessProps> = ({ 
  busName, from, to, date, seats, price, busId, onClose, onSuccess 
}) => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showOffers, setShowOffers] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [availableOffers, setAvailableOffers] = useState<Offer[]>([
    {
      id: 'offer-001',
      code: 'NEWUSER25',
      title: 'New User Special',
      discount: '25% off',
      description: 'Get 25% off on your first booking'
    },
    {
      id: 'offer-002',
      code: 'WEEKEND15',
      title: 'Weekend Getaway',
      discount: '15% off',
      description: 'Save 15% on all weekend bus trips'
    }
  ]);
  
  const { toast } = useToast();
  const { currentUser } = useAuth();
  const isMobile = useIsMobile();
  
  const calculateDiscount = (): number => {
    if (!selectedOffer) return 0;
    
    const totalAmount = price * seats.length;
    if (selectedOffer.code === 'NEWUSER25') {
      return totalAmount * 0.25;
    } else if (selectedOffer.code === 'WEEKEND15') {
      return totalAmount * 0.15;
    }
    return 0;
  };
  
  const discount = calculateDiscount();
  const totalAmount = (price * seats.length) - discount;
  
  const handleApplyOffer = (offer: Offer) => {
    setSelectedOffer(offer);
    setShowOffers(false);
    toast({
      title: "Offer Applied!",
      description: `${offer.title} has been applied to your booking.`,
    });
  };
  
  const handlePayment = async () => {
    if (!currentUser) {
      toast({
        variant: "destructive",
        title: "Login Required",
        description: "Please login to complete your booking"
      });
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Get user details from Firestore
      const userRef = doc(db, "users", currentUser.uid);
      const userSnap = await getDoc(userRef);
      const userName = userSnap.exists() ? userSnap.data().name : currentUser.displayName || "User";
      
      // Add booking to Firestore with user's name
      await addDoc(collection(db, "bookings"), {
        userId: currentUser.uid,
        userName: userName, // Store the user's name
        busId: busId,
        busName: busName,
        from: from,
        to: to,
        date: date,
        seats: seats,
        totalAmount: totalAmount,
        appliedOffer: selectedOffer ? selectedOffer.code : null,
        paymentMethod: paymentMethod,
        createdAt: new Date().toISOString(),
        status: "confirmed"
      });

      // Display success notification
      toast({
        title: "Payment Successful!",
        description: `You've successfully booked ${seats.length} seat(s) on ${busName}.`,
      });
      
      // Call success callback
      onSuccess();
    } catch (error) {
      console.error("Error processing payment:", error);
      toast({
        variant: "destructive",
        title: "Payment Failed",
        description: "An error occurred while processing your payment. Please try again."
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // Content to be displayed in both dialog and sheet
  const renderPaymentContent = () => (
    <div className="w-full space-y-6">
      {/* Booking Summary */}
      <div className="bg-gray-50 p-4 rounded-md space-y-2">
        <h4 className="font-medium text-gray-700">Booking Summary</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <span className="text-gray-600">Bus:</span>
          <span className="font-medium">{busName}</span>
          
          <span className="text-gray-600">Route:</span>
          <span className="font-medium">{from} to {to}</span>
          
          <span className="text-gray-600">Date:</span>
          <span className="font-medium">{date}</span>
          
          <span className="text-gray-600">Seats:</span>
          <span className="font-medium">{seats.join(", ")}</span>
          
          <span className="text-gray-600">Price:</span>
          <span className="font-medium">₹{price} × {seats.length}</span>
        </div>
      </div>
      
      {/* Offers Section */}
      <div>
        <div 
          className="flex items-center justify-between p-3 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50"
          onClick={() => setShowOffers(!showOffers)}
        >
          <div className="flex items-center gap-3">
            <FaTag className="text-route-primary" />
            <div>
              <h4 className="font-medium">Apply Offer</h4>
              <p className="text-xs text-gray-500">
                {selectedOffer ? `${selectedOffer.title} applied` : "Select an offer to get discounts"}
              </p>
            </div>
          </div>
          <Button
            variant="outline" 
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setShowOffers(!showOffers);
            }}
          >
            {selectedOffer ? "Change" : "View Offers"}
          </Button>
        </div>
        
        {showOffers && (
          <div className="mt-3 border border-gray-200 rounded-md p-4 space-y-3">
            <h4 className="font-medium flex items-center gap-2">
              <Ticket className="h-4 w-4" /> Available Offers
            </h4>
            
            <div className="space-y-3">
              {availableOffers.map(offer => (
                <div 
                  key={offer.id} 
                  className="flex justify-between items-center p-3 border border-gray-200 rounded-md hover:border-route-primary"
                >
                  <div>
                    <h5 className="font-medium">{offer.title}</h5>
                    <p className="text-xs text-gray-500">{offer.description}</p>
                    <p className="text-xs font-medium text-route-primary mt-1">Code: {offer.code}</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleApplyOffer(offer)}
                    disabled={selectedOffer?.id === offer.id}
                  >
                    {selectedOffer?.id === offer.id ? 'Applied' : 'Apply'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Payment Method Selection */}
      <div>
        <h4 className="font-medium mb-3">Select Payment Method</h4>
        <RadioGroup 
          value={paymentMethod} 
          onValueChange={setPaymentMethod}
          className="space-y-2"
        >
          <div className={`flex items-center space-x-2 p-3 border rounded-md ${paymentMethod === 'card' ? 'border-route-primary bg-route-light' : 'border-gray-200'}`}>
            <RadioGroupItem value="card" id="card" />
            <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer">
              <BsCreditCard /> Credit/Debit Card
            </Label>
          </div>
          
          <div className={`flex items-center space-x-2 p-3 border rounded-md ${paymentMethod === 'upi' ? 'border-route-primary bg-route-light' : 'border-gray-200'}`}>
            <RadioGroupItem value="upi" id="upi" />
            <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer">
              <BsWallet2 /> UPI Payment
            </Label>
          </div>
          
          <div className={`flex items-center space-x-2 p-3 border rounded-md ${paymentMethod === 'cash' ? 'border-route-primary bg-route-light' : 'border-gray-200'}`}>
            <RadioGroupItem value="cash" id="cash" />
            <Label htmlFor="cash" className="flex items-center gap-2 cursor-pointer">
              <FaMoneyBill /> Cash on Delivery
            </Label>
          </div>
        </RadioGroup>
      </div>
      
      {/* Price Details */}
      <div className="border-t border-gray-200 pt-4">
        <h4 className="font-medium mb-2">Price Details</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Base Fare</span>
            <span>₹{price * seats.length}</span>
          </div>
          
          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount ({selectedOffer?.title})</span>
              <span>-₹{discount}</span>
            </div>
          )}
          
          <Separator />
          
          <div className="flex justify-between font-bold">
            <span>Total Amount</span>
            <span>₹{totalAmount}</span>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between mt-4">
        <Button
          variant="outline"
          onClick={onClose}
          disabled={isProcessing}
        >
          Back
        </Button>
        
        <Button
          onClick={handlePayment}
          className="bg-route-secondary hover:bg-route-accent text-white"
          disabled={isProcessing}
        >
          {isProcessing ? "Processing..." : `Pay ₹${totalAmount}`}
        </Button>
      </div>
    </div>
  );

  return isMobile ? (
    // Mobile view - Use Sheet component
    <Sheet open={true} onOpenChange={() => onClose()}>
      <SheetContent side="bottom" className="h-[90vh] overflow-y-auto px-4 py-6">
        <SheetHeader className="text-left">
          <SheetTitle className="text-xl font-bold text-route-primary">Payment Details</SheetTitle>
          <SheetDescription>Complete your booking by making a payment</SheetDescription>
        </SheetHeader>
        <div className="mt-6">
          {renderPaymentContent()}
        </div>
      </SheetContent>
    </Sheet>
  ) : (
    // Desktop view - Use Card component with proper full-width styling
    <div className="w-full">
      <Card className="border-t-4 border-t-route-primary w-full">
        <CardHeader className="bg-gray-50">
          <h3 className="text-xl font-bold text-route-primary">Payment Details</h3>
          <p className="text-gray-600">Complete your booking by making a payment</p>
        </CardHeader>
        <CardContent className="p-6">
          {renderPaymentContent()}
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentProcess;
