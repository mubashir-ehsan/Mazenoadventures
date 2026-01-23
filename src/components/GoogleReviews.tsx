import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface GoogleReviewsProps {
  /** Optional title for the reviews section */
  title?: string;
  /** Optional custom styling classes */
  className?: string;
}

/**
 * GoogleReviews Component
 * Displays dynamic Google reviews from a Google Maps embed
 */
const GoogleReviews = ({ title = "Google Reviews", className = "" }: GoogleReviewsProps) => {
  return (
    <Card className={`w-full ${className}`}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <a href="https://g.page/r/CSsDykUxgI-LEBM/review" target="_blank" rel="noopener noreferrer" className="block">
          <div className="w-full overflow-hidden rounded-md border border-border hover:border-primary transition-colors duration-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63383688.60152991!2d0!3d14.157641200000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x20c936bc2e269df7%3A0x8b8f803145ca032b!2sMazeno%20Adventures!5e0!3m2!1sen!2s!4v1769197262814!5m2!1sen!2s" 
              width="100%" 
              height="300" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Reviews for Mazeno Adventures"
              className="w-full min-h-[300px]"
            ></iframe>
          </div>
        </a>
        <p className="text-sm text-muted-foreground mt-3">
          See our latest Google reviews and ratings from customers who have experienced our expeditions, adventures, and tours.
        </p>
      </CardContent>
    </Card>
  );
};

export default GoogleReviews;