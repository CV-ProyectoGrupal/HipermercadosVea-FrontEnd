import { Component } from '@angular/core';
import { ChevronDownIconComponent } from '../../icons/chevron-down-icon/chevron-down-icon.component';
import { FacebookIconComponent } from '../../icons/facebook-icon/facebook-icon.component';
import { TwitterIconComponent } from '../../icons/twitter-icon/twitter-icon.component';
import { YoutubeIconComponent } from '../../icons/youtube-icon/youtube-icon.component';
import { InstagramIconComponent } from '../../icons/instagram-icon/instagram-icon.component';

interface FooterColumn {
  title: string;
  links: string[];
  image?: { src: string; alt: string };
}

@Component({
  selector: 'app-footer',
  imports: [
    ChevronDownIconComponent,
    FacebookIconComponent,
    TwitterIconComponent,
    YoutubeIconComponent,
    InstagramIconComponent,
  ],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  protected readonly trustBadges = [
    { title: 'Recojo en tienda', image: '/footer/footer-benefit-pick-store.png' },
    { title: 'Delivery programado', image: '/footer/footer-benefit-delivery.png' },
    { title: 'Métodos de pago', image: '/footer/footer-benefit-pay.png' },
  ];

  protected readonly linkColumns: FooterColumn[] = [
    {
      title: 'Nosotros',
      links: [
        'Conócenos',
        'Trabaja con nosotros',
        'Responsabilidad social',
        'Nuestras tiendas',
        'Ventas corporativas',
      ],
      image: {
        src: 'https://plazavea.vteximg.com.br/arquivos/libroReclamaciones.jpg',
        alt: 'Libro de Reclamaciones',
      },
    },
    {
      title: 'Te informamos',
      links: [
        'Tarjeta Sip',
        'Concursos',
        'Vende con nosotros',
        'Cyber Days',
        'Cyber Wow',
        'Cyber Monday',
        'Black Friday',
        'Cyber Days InRetail',
        'Cyber Wow InRetail',
        'Hot Sale',
        'Cierra Puertas',
      ],
    },
    {
      title: 'Atención al cliente',
      links: [
        'Tutorial de compra',
        'Horarios atención telefónica',
        'Preguntas frecuentes',
        'Cambios y devoluciones',
        'Comprobante electrónico oriente',
        'Comprobante electrónico',
      ],
    },
    {
      title: 'Políticas y condiciones',
      links: [
        'Política de datos personales',
        'Formulario Derecho ARCO',
        'Condiciones de promociones',
        'Términos y condiciones',
      ],
      image: {
        src: 'https://plazavea.vteximg.com.br/arquivos/Reciclaje2024footer.jpg',
        alt: 'Revo - Residuos de aparatos eléctricos y electrónicos',
      },
    },
  ];
}
