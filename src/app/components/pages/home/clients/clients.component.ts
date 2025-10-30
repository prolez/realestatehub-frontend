import { Component, OnInit } from '@angular/core';
import { ApiEndpointsService } from 'src/app/services/api-endpoints.service';
import { SrcImageDto } from 'src/app/services/dto/image.dto';
import { PartnersService } from 'src/app/services/partners.service';
@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.css'],
})
export class ClientsComponent implements OnInit {
  public clients: SrcImageDto[] = [];

  constructor(private  partnerService: PartnersService, private endpointsService: ApiEndpointsService) {}

  // Settings
  settings = {
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    autoplay: true,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  ngOnInit(): void {
    this.refreshPartners();
  }

  /**
   * Actualisation des partenaires disponibles.
   */
  private refreshPartners() {
    this.partnerService
      .getPartners()
      .then((partners) => {
        this.clients = partners.map(partner => {
          const client : SrcImageDto = {
            src: this.endpointsService.createUrlImage(partner.logo.id),
            alt: partner.name
          };
          return client;
        });
      })
      .catch((error) => {
        console.error('La récupération des partenaires a échoué.');
      });
  }
}
