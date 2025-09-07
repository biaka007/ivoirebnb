import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Calendar as CalendarIcon, Users, Minus, Plus } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { ivorianCities } from "@/data/cities";

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  compact?: boolean;
}

export interface SearchFilters {
  location: string;
  checkIn: Date | undefined;
  checkOut: Date | undefined;
  guests: number;
}

export default function SearchBar({ onSearch, compact = false }: SearchBarProps) {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(2);
  const [showGuestPopover, setShowGuestPopover] = useState(false);

  const handleSearch = () => {
    onSearch({
      location,
      checkIn,
      checkOut,
      guests
    });
  };

  if (compact) {
    return (
      <Card className="p-2 shadow-lg">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="border-0 shadow-none">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Où aller ?" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {ivorianCities.map((city) => (
                  <SelectItem key={city.name} value={city.name}>
                    {city.name}, {city.region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleSearch} size="sm">
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 shadow-xl bg-white">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Location */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Destination</label>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Choisir une ville" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {ivorianCities.map((city) => (
                <SelectItem key={city.name} value={city.name}>
                  {city.name}, {city.region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Check-in */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Arrivée</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {checkIn ? format(checkIn, "dd MMM yyyy", { locale: fr }) : "Date d'arrivée"}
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

        {/* Check-out */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Départ</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {checkOut ? format(checkOut, "dd MMM yyyy", { locale: fr }) : "Date de départ"}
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

        {/* Guests */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Invités</label>
          <Popover open={showGuestPopover} onOpenChange={setShowGuestPopover}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start text-left font-normal">
                <Users className="mr-2 h-4 w-4" />
                {guests} invité{guests > 1 ? 's' : ''}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="flex items-center justify-between">
                <span>Nombre d'invités</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    disabled={guests <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-8 text-center">{guests}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setGuests(Math.min(10, guests + 1))}
                    disabled={guests >= 10}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="mt-6">
        <Button onClick={handleSearch} className="w-full bg-orange-500 hover:bg-orange-600">
          <Search className="w-4 h-4 mr-2" />
          Rechercher
        </Button>
      </div>
    </Card>
  );
}