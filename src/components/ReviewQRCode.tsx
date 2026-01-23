import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import qrCodeImage from "@/assets/Mazeno Adventures Review QR Code.png";

interface ReviewQRCodeProps {
  /** Optional title for the QR code section */
  title?: string;
  /** Optional custom styling classes */
  className?: string;
}

/**
 * ReviewQRCode Component
 * Displays a QR code for customers to leave reviews
 */
const ReviewQRCode = ({ title = "Leave Us a Review", className = "" }: ReviewQRCodeProps) => {
  return (
    <Card className={`w-full ${className}`}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center space-y-4">
          <img 
            src={qrCodeImage} 
            alt="Scan QR Code to leave a review for Mazeno Adventures" 
            className="w-48 h-48 object-contain"
          />
          <p className="text-center text-sm text-muted-foreground">
            Scan the QR code to leave us a review on Google!
          </p>
          <Button asChild variant="outline">
            <a 
              href="https://g.page/r/CSsDykUxgI-LEBM/review" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Leave a Review
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReviewQRCode;