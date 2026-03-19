export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatRating(rating: number | undefined): string {
  return rating !== undefined ? `${rating} ★` : 'No rating';
}

export function formatDeliveryTime(time: string | undefined): string {
  return time !== undefined ? time : 'Time varies';
}
