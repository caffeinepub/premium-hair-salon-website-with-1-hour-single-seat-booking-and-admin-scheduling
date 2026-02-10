export function formatDate(timestamp: bigint): string {
  const date = new Date(Number(timestamp) / 1_000_000);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatTime(timestamp: bigint): string {
  const date = new Date(Number(timestamp) / 1_000_000);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatPrice(price: bigint): string {
  return `$${price.toString()}`;
}

export function getDayStartTimestamp(date: Date): bigint {
  const dayStart = new Date(date);
  dayStart.setHours(0, 0, 0, 0);
  return BigInt(dayStart.getTime()) * BigInt(1_000_000);
}

export function getTimeSlotTimestamp(date: Date, hour: number): bigint {
  const slotDate = new Date(date);
  slotDate.setHours(hour, 0, 0, 0);
  return BigInt(slotDate.getTime()) * BigInt(1_000_000);
}

export function extractHourFromTimestamp(timestamp: bigint): number {
  const date = new Date(Number(timestamp) / 1_000_000);
  return date.getHours();
}
