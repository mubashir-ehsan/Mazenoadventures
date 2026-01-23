import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, MapPin, Calendar, Star } from "lucide-react";
import { Link } from "react-router-dom";

interface ExpeditionCardProps {
  id: string;
  title: string;
  peak: string;
  elevation: string;
  duration: string;
  groupSize: string;
  difficulty: number;
  minAge: string;
  pickupLocation: string;
  tourType: string;
  description: string;
  image: string;
  rating?: number;
  reviews?: number;
}

const ExpeditionCard = ({ 
  id, 
  title, 
  peak, 
  elevation, 
  duration, 
  groupSize, 
  difficulty, 
  minAge, 
  pickupLocation, 
  tourType, 
  description, 
  image,
  rating = 4.8,
  reviews = 127 
}: ExpeditionCardProps) => {
  return (
    <Card className="overflow-hidden shadow-[0_10px_35px_rgb(0,0,0,0.15)] hover:shadow-[0_15px_45px_rgb(0,0,0,0.22)] transition-all duration-300 transform hover:-translate-y-3 bg-white/95 dark:bg-card backdrop-blur-sm border-0">
      <div className="relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 md:h-64 object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-secondary/90 text-secondary-foreground shadow-[0_4px_12px_rgb(0,0,0,0.15)] backdrop-blur-sm">
            {elevation}
          </Badge>
        </div>
        <div className="absolute top-4 right-4">
          <Badge variant="outline" className="bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white border-white/50 dark:border-gray-700/50 backdrop-blur-md shadow-[0_4px_12px_rgb(0,0,0,0.15)]">
            {tourType}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-primary" />
            <span>{groupSize} People</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{pickupLocation}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>Min Age: {minAge}</span>
          </div>
        </div>

        <div className="flex justify-end mb-4">
          <div className="flex">
            {[...Array(difficulty)].map((_, i) => (
              <div key={i} className="w-2 h-6 bg-primary mr-1 rounded-sm"></div>
            ))}
            {[...Array(5 - difficulty)].map((_, i) => (
              <div key={i} className="w-2 h-6 bg-gray-300 mr-1 rounded-sm"></div>
            ))}
          </div>
        </div>

        <div className="flex space-x-2">
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <Link to={`/expedition/${id}`}>
              Quick View
            </Link>
          </Button>
          <Button variant="mountain" size="sm" className="flex-1" asChild>
            <Link to={`/expedition/${id}`}>
              Book Now
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExpeditionCard;