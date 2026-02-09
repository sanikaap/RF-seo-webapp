import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center">
          <div className="rounded-full bg-destructive/10 p-6">
            <AlertCircle className="h-16 w-16 text-destructive" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Country Not Found</h1>
          <p className="text-lg text-muted-foreground">
            The country you're looking for doesn't exist in our database.
          </p>
        </div>

        <Link href="/">
          <Button size="lg">
            Return to Homepage
          </Button>
        </Link>
      </div>
    </div>
  );
}
