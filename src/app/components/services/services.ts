import { Component, inject } from '@angular/core';
import { Service } from '../../models/service.model';
import { Whatsapp } from '../services/whatsapp';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class Services {
  private readonly whatsapp = inject(Whatsapp);

 services: Service[] = [
  
  {
    name: 'Liberação miofascial',
    description: 'Técnica que trabalha a fáscia muscular para aliviar tensões profundas e melhorar a mobilidade.',
    price: 180,
    image: '/image/servicos/liberacao-Miofascial.png'
  },
  {
    name: 'Ventosaterapia',
    description: 'Uso de ventosas para estimular a circulação sanguínea e aliviar dores musculares.',
    price: 150,
    image: '/image/servicos/Ventosa-Terapia.png'
  },
   {
    name: 'Massagem terapêutica',
    description: 'Foco em pontos de dor e tensão, aliviando desconfortos musculares específicos.',
    price: 150,
    image: '/image/servicos/Massagem-Relaxante.png'
  },
  {
    name: 'Massagem relaxante',
    description: 'Movimentos calmos e envolventes que aliviam o estresse e promovem relaxamento profundo do corpo.',
    price: 140,
    image: '/image/servicos/Massagem-Relaxante.png'
  },
{
    name: 'Massagem relaxante com bambu',
    description: 'Bastões de bambu deslizam sobre o corpo, intensificando o relaxamento muscular.',
    price: 150,
    image: '/image/servicos/Massagem-Com-Bambu.png'
  },
    {
    name: 'Massagem relaxante com pedras quentes',
    description: 'Pedras aquecidas ajudam a soltar a musculatura e proporcionam sensação de bem-estar profundo.',
    price: 150,
    image: '/image/servicos/Massagem-Relaxante-C-pedra.png'
  },
  
 {
  name: 'Reflexologia podal',
  description: 'Massagem em pontos específicos dos pés que estimula órgãos e sistemas do corpo, promovendo relaxamento e equilíbrio geral.',
  price: 100,
  image: '/image/servicos/pes.png'
},
{
    name: 'Esfoliação corporal',
    description: 'Remove células mortas e renova a pele, deixando-a mais macia e revitalizada.',
    price: 150,
    image: '/image/servicos/Esfoliacao-Corporal.png'
  },
  
  

  {
    name: 'Drenagem linfática',
    description: 'Massagem suave que estimula o sistema linfático, reduzindo inchaços e retenção de líquidos.',
    price: 150,
    image: '/image/servicos/Drenagem-Infarica.png'
  },
  

];

  selectService(service: Service): void {
    this.whatsapp.openChat(service.name);
  }
}