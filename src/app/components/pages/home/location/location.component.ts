import { Component, OnInit, ViewChild } from '@angular/core';
import { LocationDTO } from 'src/app/services/dto/location.dto';
import { PropertiesService } from 'src/app/services/properties.service';

@Component({
  selector: 'app-location',
  templateUrl: './location.component.html',
  styleUrls: ['./location.component.css'],
})
export class LocationComponent implements OnInit {
  public locations: LocationDTO[];

  constructor(private propertiesService: PropertiesService) {}

  ngOnInit(): void {
    this.propertiesService.getLocations().then((locations) => {
      this.locations = locations.sort((a, b) => a.city.localeCompare(b.city));
    });
  }
}
