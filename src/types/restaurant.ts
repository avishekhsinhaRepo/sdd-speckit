export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating?: number;
  deliveryTime?: string;
  imageUrl?: string;
  menuItems: MenuItem[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
}

export interface AppState {
  currentView: 'list' | 'detail' | 'cart';
  selectedRestaurantId: string | null;
}
