import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, Award } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-gradient-to-br from-background to-muted">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/assets/generated/hero-banner.dim_1600x900.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="container relative z-10 mx-auto px-4 py-20 text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Premium Grooming
            <br />
            <span className="text-accent">Redefined</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Experience exceptional service with our expert stylists. Book your one-hour session and
            discover the art of premium grooming.
          </p>
          <Button
            size="lg"
            onClick={() => navigate({ to: '/booking' })}
            className="h-12 px-8 text-base"
          >
            Book Your Appointment
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <Calendar className="h-8 w-8 text-accent" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Easy Booking</h3>
                <p className="text-muted-foreground">
                  Simple online booking system. Choose your date, time, and service in minutes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <Clock className="h-8 w-8 text-accent" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Fixed 1-Hour Sessions</h3>
                <p className="text-muted-foreground">
                  Every appointment is a dedicated one-hour session for personalized attention.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <Award className="h-8 w-8 text-accent" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Expert Stylists</h3>
                <p className="text-muted-foreground">
                  Highly trained professionals dedicated to delivering exceptional results.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Transform Your Look?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Join hundreds of satisfied clients who trust us with their grooming needs.
          </p>
          <Button
            size="lg"
            onClick={() => navigate({ to: '/booking' })}
            className="h-12 px-8 text-base"
          >
            Book Now
          </Button>
        </div>
      </section>
    </div>
  );
}
