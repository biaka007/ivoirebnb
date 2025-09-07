import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Calendar as CalendarIcon, Users, Minus, Plus } from "lucide-react";
import { format, differenceInDays } from "date-fns";
import { fr } from "date-fns/locale";
import { Property } from "@/data/properties";

interface BookingFormProps {
  property: Property;
  onBooking: (bookingData: BookingData) => void;
}

export interface BookingData {
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
  guestInfo: {
    name: string;
    email: string;
    phone: string;
  };
}

export default function BookingForm({ property, onBooking }: BookingFormProps) {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");

  const nights = checkIn && checkOut ? differenceInDays(checkOut, checkIn) : 0;
  const subtotal = nights * property.price;
  const serviceFee = subtotal * 0.1; // 10% service fee
  const totalPrice = subtotal + serviceFee;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR').format(price);
  };

  const handleBooking = () => {
    if (!checkIn || !checkOut || !guestName || !guestEmail) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    onBooking({
      checkIn,
      checkOut,
      guests,
      totalPrice,
      guestInfo: {
        name: guestName,
        email: guestEmail,
        phone: guestPhone
      }
    });
  };

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{formatPrice(property.price)} XOF</span>
          <span className="text-sm font-normal text-gray-500">par nuit</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Date Selection */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label>Arrivée</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {checkIn ? format(checkIn, "dd/MM", { locale: fr }) : "Date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={checkIn}
                  onSelect={setCheckIn}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          
          <div>
            <Label>Départ</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {checkOut ? format(checkOut, "dd/MM", { locale: fr }) : "Date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={checkOut}
                  onSelect={setCheckOut}
                  disabled={(date) => date < new Date() || (checkIn && date <= checkIn)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Guest Selection */}
        <div>
          <Label>Invités</Label>
          <div className="flex items-center justify-between border rounded-md p-2">
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-2" />
              <span>{guests} invité{guests > 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setGuests(Math.max(1, guests - 1))}
                disabled={guests <= 1}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setGuests(Math.min(property.guests, guests + 1))}
                disabled={guests >= property.guests}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Guest Information */}
        <div className="space-y-3">
          <Label>Informations du voyageur</Label>
          <Input
            placeholder="Nom complet *"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
          />
          <Input
            type="email"
            placeholder="Email *"
            value={guestEmail}
            onChange={(e) => setGuestEmail(e.target.value)}
          />
          <Input
            type="tel"
            placeholder="Téléphone"
            value={guestPhone}
            onChange={(e) => setGuestPhone(e.target.value)}
          />
        </div>

        {/* Price Breakdown */}
        {nights > 0 && (
          <div className="space-y-2">
            <Separator />
            <div className="flex justify-between">
              <span>{formatPrice(property.price)} XOF × {nights} nuit{nights > 1 ? 's' : ''}</span>
              <span>{formatPrice(subtotal)} XOF</span>
            </div>
            <div className="flex justify-between">
              <span>Frais de service</span>
              <span>{formatPrice(serviceFee)} XOF</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatPrice(totalPrice)} XOF</span>
            </div>
          </div>
        )}

        <Button 
          onClick={handleBooking} 
          className="w-full bg-orange-500 hover:bg-orange-600"
          disabled={!checkIn || !checkOut || nights <= 0}
        >
          Réserver
        </Button>

        <p className="text-xs text-gray-500 text-center">
          Vous ne serez pas débité pour le moment
        </p>
      </CardContent>
    </Card>
  );
}