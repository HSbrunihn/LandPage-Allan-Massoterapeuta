import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Whatsapp {
  private readonly phoneNumber = '5545999782140';

  generateMessage(itemName: string): string {
    return `Olá! Tenho interesse no serviço ${itemName}. Gostaria de saber mais informações e verificar a disponibilidade.`;
  }

  generateLink(message: string): string {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${this.phoneNumber}?text=${encodedMessage}`;
  }

  openChat(itemName: string): void {
    const message = this.generateMessage(itemName);
    const url = this.generateLink(message);
    window.open(url, '_blank');
  }
}