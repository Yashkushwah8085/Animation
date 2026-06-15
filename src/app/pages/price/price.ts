import { Component } from '@angular/core';

interface PricingPlan {
  id: number;
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  templateUrl: './price.html'
})
export class PricingComponent {
  plans: PricingPlan[] = [
    {
      id: 1,
      name: 'Starter',
      price: 499,
      description: 'Perfect for small projects and startups.',
      features: [
        '5 Days Delivery',
        '2 Revisions',
        'HD Quality',
        'Email Support'
      ]
    },
    {
      id: 2,
      name: 'Standard',
      price: 999,
      description: 'Ideal for growing businesses and agencies.',
      popular: true,
      features: [
        '10 Days Delivery',
        '5 Revisions',
        'Full HD Quality',
        'Priority Support'
      ]
    },
    {
      id: 3,
      name: 'Premium',
      price: 1999,
      description: 'Best for large projects and enterprises.',
      features: [
        '15 Days Delivery',
        'Unlimited Revisions',
        '4K Quality',
        'Dedicated Support'
      ]
    },
    
    
  ];
  
}
function calculateTotal(price:number, quantity:number){
              

}