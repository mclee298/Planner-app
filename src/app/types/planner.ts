export interface PlannerConfiguration {
  size: 'A5' | 'A4';
  coverType: 'hardcover' | 'softcover';
  coverColor: string;
  customText: string;
  layout: 'daily' | 'weekly';
  selectedAddons: string[];
  totalPrice: number;
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  phone?: string;
}

export interface UserProfile extends CustomerInfo {
  id: string;
  savedConfigurations?: PlannerConfiguration[];
}

export interface OrderDetails {
  orderId: string;
  isGuestCheckout: boolean;
  customer: CustomerInfo;
  configuration: PlannerConfiguration;
  createdAt: Date;
  status: 'pending' | 'paid' | 'shipped';
}