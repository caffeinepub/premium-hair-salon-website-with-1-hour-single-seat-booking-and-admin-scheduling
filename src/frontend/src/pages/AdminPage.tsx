import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGetAllAppointments, useCancelAppointment } from '../hooks/useAdminAppointments';
import { useBlockTimeSlot } from '../hooks/useBlockTimeSlot';
import { LoadingAppointments } from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { formatDate, formatTime, formatPrice, getTimeSlotTimestamp } from '../lib/formatting';
import { Calendar as CalendarIcon, Clock, Trash2, Ban } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminPage() {
  const [blockDate, setBlockDate] = useState<Date | undefined>(undefined);
  const [blockHour, setBlockHour] = useState<string>('');
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: appointments, isLoading, error, refetch } = useGetAllAppointments();
  const cancelAppointment = useCancelAppointment();
  const blockTimeSlot = useBlockTimeSlot();

  const handleCancelAppointment = async (appointmentId: bigint, customerName: string) => {
    if (!confirm(`Are you sure you want to cancel the appointment for ${customerName}?`)) {
      return;
    }

    try {
      await cancelAppointment.mutateAsync(appointmentId);
      toast.success('Appointment cancelled successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to cancel appointment');
    }
  };

  const handleBlockSlot = async () => {
    if (!blockDate || !blockHour) {
      toast.error('Please select both date and time');
      return;
    }

    const timeSlot = getTimeSlotTimestamp(blockDate, parseInt(blockHour));

    try {
      await blockTimeSlot.mutateAsync(timeSlot);
      toast.success('Time slot blocked successfully');
      setDialogOpen(false);
      setBlockDate(undefined);
      setBlockHour('');
    } catch (error: any) {
      if (error.message?.includes('already booked')) {
        toast.error('This time slot is already booked or blocked');
      } else {
        toast.error(error.message || 'Failed to block time slot');
      }
    }
  };

  const upcomingAppointments = appointments?.filter((apt) => !apt.isBlockedSlot) || [];
  const blockedSlots = appointments?.filter((apt) => apt.isBlockedSlot) || [];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-lg text-muted-foreground">
          Manage appointments and control availability
        </p>
      </div>

      <Tabs defaultValue="appointments" className="space-y-6">
        <TabsList>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="blocked">Blocked Slots</TabsTrigger>
        </TabsList>

        <TabsContent value="appointments" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Upcoming Appointments</CardTitle>
                  <CardDescription>
                    {upcomingAppointments.length} appointment(s) scheduled
                  </CardDescription>
                </div>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Ban className="mr-2 h-4 w-4" />
                      Block Time Slot
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Block Time Slot</DialogTitle>
                      <DialogDescription>
                        Select a date and time to block from customer bookings
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Date</label>
                        <Calendar
                          mode="single"
                          selected={blockDate}
                          onSelect={setBlockDate}
                          disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                          className="rounded-md border"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Time</label>
                        <Select value={blockHour} onValueChange={setBlockHour}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select hour" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 12 }, (_, i) => i + 8).map((hour) => (
                              <SelectItem key={hour} value={hour.toString()}>
                                {hour}:00 {hour < 12 ? 'AM' : 'PM'}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        onClick={handleBlockSlot}
                        disabled={blockTimeSlot.isPending || !blockDate || !blockHour}
                      >
                        {blockTimeSlot.isPending ? 'Blocking...' : 'Block Slot'}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading && <LoadingAppointments />}
              {error && (
                <ErrorState
                  message="Failed to load appointments"
                  onRetry={() => refetch()}
                />
              )}
              {upcomingAppointments.length === 0 && !isLoading && (
                <p className="text-center text-muted-foreground">No upcoming appointments</p>
              )}
              {upcomingAppointments.length > 0 && (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {upcomingAppointments.map((appointment) => (
                        <TableRow key={appointment.id.toString()}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="font-medium">{formatDate(appointment.timeSlot)}</p>
                                <p className="text-sm text-muted-foreground">
                                  {formatTime(appointment.timeSlot)}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">{appointment.customerName}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {appointment.contactInfo}
                          </TableCell>
                          <TableCell>{appointment.service.name}</TableCell>
                          <TableCell>{formatPrice(appointment.service.price)}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                handleCancelAppointment(appointment.id, appointment.customerName)
                              }
                              disabled={cancelAppointment.isPending}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blocked" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Blocked Time Slots</CardTitle>
              <CardDescription>
                {blockedSlots.length} slot(s) currently blocked
              </CardDescription>
            </CardHeader>
            <CardContent>
              {blockedSlots.length === 0 && (
                <p className="text-center text-muted-foreground">No blocked time slots</p>
              )}
              {blockedSlots.length > 0 && (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {blockedSlots.map((slot) => (
                        <TableRow key={slot.id.toString()}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="font-medium">{formatDate(slot.timeSlot)}</p>
                                <p className="text-sm text-muted-foreground">
                                  {formatTime(slot.timeSlot)}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">Blocked</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCancelAppointment(slot.id, 'blocked slot')}
                              disabled={cancelAppointment.isPending}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
