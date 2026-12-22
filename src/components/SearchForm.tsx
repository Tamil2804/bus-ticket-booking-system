
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cities } from '@/data/buses';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface SearchFormProps {
  onSearch: (from: string, to: string, date: Date | undefined) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch }) => {
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");
  const [date, setDate] = useState<Date>();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(from, to, date);
  };

  return (
    <Card className="w-full shadow-lg border-t-4 border-t-route-primary">
      <CardContent className="p-6">
        <form onSubmit={handleSearch} className="space-y-6">
          <h2 className="text-2xl font-bold text-route-primary mb-6">Search for Buses</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from" className="text-sm font-medium text-route-primary">From</label>
              <Select value={from} onValueChange={setFrom} required>
                <SelectTrigger className="border-route-primary/30 focus:ring-route-primary">
                  <SelectValue placeholder="Select departure city" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label htmlFor="to" className="text-sm font-medium text-route-primary">To</label>
              <Select value={to} onValueChange={setTo} required>
                <SelectTrigger className="border-route-primary/30 focus:ring-route-primary">
                  <SelectValue placeholder="Select arrival city" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label htmlFor="date" className="text-sm font-medium text-route-primary">Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full border-route-primary/30 justify-start text-left font-normal",
                      !date && "text-gray-500"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 text-route-primary" />
                    {date ? format(date, "PPP") : <span>Select date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-route-secondary hover:bg-route-accent text-white font-bold py-3"
            disabled={!from || !to || !date}
          >
            Search Buses
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default SearchForm;
