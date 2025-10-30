import { Component, OnInit } from '@angular/core';
import { ProgramDTO } from 'src/app/services/dto/program.dto';
import { PropertiesService } from 'src/app/services/properties.service';

@Component({
  selector: 'app-recentlisting',
  templateUrl: './recentlisting.component.html',
  styleUrls: ['./recentlisting.component.css'],
})
export class RecentlistingComponent implements OnInit {
  public programs: ProgramDTO[];

  constructor(private propertiesService: PropertiesService) {}

  ngOnInit(): void {
    this.refreshPrograms();
  }

  // Settings
  settings = {
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: '.listings .slider-prev',
    nextArrow: '.listings .slider-next',
    dots: false,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  }

  private refreshPrograms() {
    this.programs = [];
    this.propertiesService
      .getPrograms({
        limit: 10,
        sort: "publication-desc"
      })
      .then((data) => {
        this.programs = data;
      });
  }
}
