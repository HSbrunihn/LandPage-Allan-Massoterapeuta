import { Component } from '@angular/core';
import { Plan } from '../../models/plan.model';

@Component({
  selector: 'app-plans',
  imports: [],
  templateUrl: './plans.html',
  styleUrl: './plans.scss'
})
export class Plans {
  private readonly whatsappNumber = '5545999999999'; // troca pelo número real do Allan

  plans: Plan[] = [
    { name: 'Relax', sessions: 1, price: 120, featured: false },
    { name: 'Bem-estar', sessions: 4, price: 420, featured: true },
    { name: 'Premium', sessions: 8, price: 780, featured: false }
  ];

  selectPlan(plan: Plan): void {
    const message = `Olá! Tenho interesse no Plano ${plan.name}. Gostaria de saber mais informações e verificar a disponibilidade.`;
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${this.whatsappNumber}?text=${encodedMessage}`;

    window.open(url, '_blank');
  }
}