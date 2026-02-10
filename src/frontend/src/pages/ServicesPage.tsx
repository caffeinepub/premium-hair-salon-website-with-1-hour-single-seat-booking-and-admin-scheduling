import { useGetServices } from '../hooks/useServices';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingServices } from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { formatPrice } from '../lib/formatting';
import { Clock } from 'lucide-react';

export default function ServicesPage() {
  const { data: services, isLoading, error, refetch } = useGetServices();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">Services & Pricing</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          All services include a dedicated one-hour session with our expert stylists
        </p>
      </div>

      {isLoading && <LoadingServices />}

      {error && (
        <ErrorState
          message="Failed to load services. Please try again."
          onRetry={() => refetch()}
        />
      )}

      {services && services.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id.toString()}>
              <CardHeader>
                <CardTitle>{service.name}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  1 hour session
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{formatPrice(service.price)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {services && services.length === 0 && (
        <div className="text-center text-muted-foreground">
          <p>No services available at the moment.</p>
        </div>
      )}
    </div>
  );
}
