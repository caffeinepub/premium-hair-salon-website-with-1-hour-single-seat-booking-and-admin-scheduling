import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">Contact Us</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Get in touch with us for any questions or to book your appointment
        </p>
      </div>

      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
              <MapPin className="h-6 w-6 text-accent" />
            </div>
            <CardTitle>Location</CardTitle>
            <CardDescription>Visit us at our salon</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              123 Style Street
              <br />
              New York, NY 10001
              <br />
              United States
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
              <Phone className="h-6 w-6 text-accent" />
            </div>
            <CardTitle>Phone</CardTitle>
            <CardDescription>Call us during business hours</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">(555) 123-4567</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
              <Mail className="h-6 w-6 text-accent" />
            </div>
            <CardTitle>Email</CardTitle>
            <CardDescription>Send us a message</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">hello@luxesalon.com</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
              <Clock className="h-6 w-6 text-accent" />
            </div>
            <CardTitle>Hours</CardTitle>
            <CardDescription>We're open</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 text-muted-foreground">
              <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
              <p>Saturday: 9:00 AM - 6:00 PM</p>
              <p>Sunday: 10:00 AM - 5:00 PM</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
