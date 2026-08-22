import { Component } from '@angular/core';
import { GalleryImage } from '../../models/gallery-image.model';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class Gallery {
  images: GalleryImage[] = [
    { src: '/image/gallery/ambiente.jpg', alt: 'Ambiente de atendimento' },
    { src: '/image/gallery/sala-de-atendimento.jpg', alt: 'Sala de atendimento' },
    { src: '/image/gallery/salademassagem.jpg', alt: 'Sala de massagem' },
    { src: '/image/gallery/decoracoes.jpg', alt: 'Detalhes da decoração' }
  ];
}