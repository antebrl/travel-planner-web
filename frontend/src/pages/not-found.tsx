import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const NotFound = () => {
  const location = useLocation();

  const message =
    location.state?.message ||
    "Looks like you've wandered off the map. The page you're looking for doesn't exist.";

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <div className="text-center">
        <MapPin className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
        <h1 className="text-4xl font-bold mb-2">404</h1>
        <h2 className="text-2xl font-medium mb-4">{message}</h2>
        <Button asChild>
          <Link to="/">Return to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
