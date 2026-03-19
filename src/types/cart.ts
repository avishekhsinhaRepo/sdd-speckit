export interface CartItem {
  id: string;                    // Unique cart item ID (e.g., "cart-item-001")
  menuItemId: string;            // Reference to MenuItem.id
  restaurantId: string;          // Reference to Restaurant.id
  restaurantName: string;        // Denormalized restaurant name for display
  itemName: string;              // Denormalized menu item name for display
  price: number;                 // Item price in USD (copied from MenuItem)
  quantity: number;              // Quantity in cart (1-99)
  subtotal: number;              // Calculated: price × quantity
}

export interface Cart {
  items: CartItem[];             // Array of cart items (ordered by add time)
  total: number;                 // Calculated: sum of all item subtotals
  itemCount: number;             // Calculated: sum of all item quantities
}
