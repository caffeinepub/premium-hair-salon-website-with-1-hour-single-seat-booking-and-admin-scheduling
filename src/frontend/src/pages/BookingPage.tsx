import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useGetServices } from '../hooks/useServices';
import { useGetAvailableSlots } from '../hooks/useAvailability';
import { useCreateAppointment } from '../hooks/useCreateAppointment';
import { LoadingServices, LoadingSlots } from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { formatDate, formatTime, formatPrice, getDayStartTimestamp, extractHourFromTimestamp } from '../lib/formatting';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import type { Service, Time } from '../backend';

type BookingStep = 'date' | 'slot' | 'service' | 'contact' | 'review' | 'confirmation';

export default function BookingPage() {
  const [step, setStep] = useState<BookingStep>('date');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedSlot, setSelectedSlot] = useState<Time | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [notes, setNotes] = useState('');
  const [appointmentId, setAppointmentId] = useState<bigint | null>(null);

  const dayStartTimestamp = selectedDate ? getDayStartTimestamp(selectedDate) : null;
  const { data: services, isLoading: servicesLoading, error: servicesError } = useGetServices();
  const { data: availableSlots, isLoading: slotsLoading, error: slotsError, refetch: refetchSlots } = useGetAvailableSlots(dayStartTimestamp);
  const createAppointment = useCreateAppointment();

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedSlot(null);
    if (date) {
      setStep('slot');
    }
  };

  const handleSlotSelect = (slot: Time) => {
    setSelectedSlot(slot);
    setStep('service');
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep('contact');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !contactInfo.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }
    setStep('review');
  };

  const handleConfirmBooking = async () => {
    if (!selectedSlot || !selectedService) return;

    try {
      const id = await createAppointment.mutateAsync({
        timeSlot: selectedSlot,
        serviceId: selectedService.id,
        customerName: customerName.trim(),
        contactInfo: contactInfo.trim(),
      });
      setAppointmentId(id);
      setStep('confirmation');
      toast.success('Appointment booked successfully!');
    } catch (error: any) {
      if (error.message?.includes('already booked')) {
        toast.error('This time slot is no longer available. Please choose another time.');
        refetchSlots();
        setStep('slot');
      } else {
        toast.error('Failed to book appointment. Please try again.');
      }
    }
  };

  const resetBooking = () => {
    setStep('date');
    setSelectedDate(undefined);
    setSelectedSlot(null);
    setSelectedService(null);
    setCustomerName('');
    setContactInfo('');
    setNotes('');
    setAppointmentId(null);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight">Book Your Appointment</h1>
          <p className="text-lg text-muted-foreground">
            Reserve your one-hour session in just a few simple steps
          </p>
        </div>

        {/* Progress Indicator */}
        {step !== 'confirmation' && (
          <div className="mb-8 flex items-center justify-center gap-2">
            {['date', 'slot', 'service', 'contact', 'review'].map((s, index) => (
              <div key={s} className="flex items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                    step === s
                      ? 'bg-primary text-primary-foreground'
                      : ['date', 'slot', 'service', 'contact', 'review'].indexOf(step) >
                        ['date', 'slot', 'service', 'contact', 'review'].indexOf(s)
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {index + 1}
                </div>
                {index < 4 && <div className="mx-2 h-0.5 w-8 bg-border" />}
              </div>
            ))}
          </div>
        )}

        {/* Date Selection */}
        {step === 'date' && (
          <Card>
            <CardHeader>
              <CardTitle>Select a Date</CardTitle>
              <CardDescription>Choose a date for your appointment</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={handleDateSelect}
                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        )}

        {/* Time Slot Selection */}
        {step === 'slot' && (
          <Card>
            <CardHeader>
              <CardTitle>Select a Time</CardTitle>
              <CardDescription>
                Available 1-hour slots for {selectedDate && formatDate(getDayStartTimestamp(selectedDate))}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {slotsLoading && <LoadingSlots />}
              {slotsError && (
                <ErrorState
                  message="Failed to load available time slots"
                  onRetry={() => refetchSlots()}
                />
              )}
              {availableSlots && availableSlots.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {availableSlots.map((slot) => (
                    <Button
                      key={slot.toString()}
                      variant="outline"
                      onClick={() => handleSlotSelect(slot)}
                      className="h-12"
                    >
                      {formatTime(slot)}
                    </Button>
                  ))}
                </div>
              )}
              {availableSlots && availableSlots.length === 0 && (
                <p className="text-center text-muted-foreground">
                  No available slots for this date. Please choose another date.
                </p>
              )}
              <div className="mt-4">
                <Button variant="ghost" onClick={() => setStep('date')}>
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Back to Date
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Service Selection */}
        {step === 'service' && (
          <Card>
            <CardHeader>
              <CardTitle>Select a Service</CardTitle>
              <CardDescription>Choose the service you'd like</CardDescription>
            </CardHeader>
            <CardContent>
              {servicesLoading && <LoadingServices />}
              {servicesError && (
                <ErrorState message="Failed to load services" />
              )}
              {services && services.length > 0 && (
                <div className="space-y-3">
                  {services.map((service) => (
                    <button
                      key={service.id.toString()}
                      onClick={() => handleServiceSelect(service)}
                      className="flex w-full items-center justify-between rounded-lg border border-border p-4 text-left transition-colors hover:bg-accent/50"
                    >
                      <div>
                        <p className="font-medium">{service.name}</p>
                        <p className="text-sm text-muted-foreground">1 hour session</p>
                      </div>
                      <p className="text-lg font-semibold">{formatPrice(service.price)}</p>
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-4">
                <Button variant="ghost" onClick={() => setStep('slot')}>
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Back to Time
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Contact Details */}
        {step === 'contact' && (
          <Card>
            <CardHeader>
              <CardTitle>Contact Details</CardTitle>
              <CardDescription>Please provide your contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact">Phone or Email *</Label>
                  <Input
                    id="contact"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="(555) 123-4567 or email@example.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special requests or preferences..."
                    rows={3}
                  />
                </div>
                <div className="flex gap-3">
                  <Button type="button" variant="ghost" onClick={() => setStep('service')}>
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button type="submit" className="flex-1">
                    Continue to Review
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Review */}
        {step === 'review' && selectedDate && selectedSlot && selectedService && (
          <Card>
            <CardHeader>
              <CardTitle>Review Your Booking</CardTitle>
              <CardDescription>Please confirm your appointment details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg border border-border p-4">
                  <h3 className="mb-3 font-semibold">Appointment Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">{formatDate(getDayStartTimestamp(selectedDate))}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-medium">{formatTime(selectedSlot)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service:</span>
                      <span className="font-medium">{selectedService.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">1 hour</span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-2">
                      <span className="text-muted-foreground">Price:</span>
                      <span className="font-semibold">{formatPrice(selectedService.price)}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-border p-4">
                  <h3 className="mb-3 font-semibold">Contact Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Name:</span>
                      <span className="font-medium">{customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contact:</span>
                      <span className="font-medium">{contactInfo}</span>
                    </div>
                    {notes && (
                      <div className="pt-2">
                        <span className="text-muted-foreground">Notes:</span>
                        <p className="mt-1 font-medium">{notes}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="ghost" onClick={() => setStep('contact')}>
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    onClick={handleConfirmBooking}
                    disabled={createAppointment.isPending}
                    className="flex-1"
                  >
                    {createAppointment.isPending ? 'Booking...' : 'Confirm Booking'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Confirmation */}
        {step === 'confirmation' && selectedDate && selectedSlot && selectedService && (
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                <CheckCircle2 className="h-10 w-10 text-accent" />
              </div>
              <CardTitle>Booking Confirmed!</CardTitle>
              <CardDescription>
                Your appointment has been successfully booked
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg border border-border bg-muted/30 p-4">
                  <h3 className="mb-3 font-semibold">Appointment Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Confirmation ID:</span>
                      <span className="font-medium">{appointmentId?.toString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">{formatDate(getDayStartTimestamp(selectedDate))}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-medium">{formatTime(selectedSlot)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service:</span>
                      <span className="font-medium">{selectedService.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Name:</span>
                      <span className="font-medium">{customerName}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-accent/10 p-4 text-sm">
                  <p className="text-muted-foreground">
                    We look forward to seeing you! Please arrive 5 minutes early for your appointment.
                  </p>
                </div>

                <Button onClick={resetBooking} className="w-full">
                  Book Another Appointment
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
