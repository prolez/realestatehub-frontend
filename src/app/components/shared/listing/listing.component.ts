import { Component, Input, OnInit } from '@angular/core';
import { AppService } from 'src/app/app.service';
import { ApiEndpointsService } from 'src/app/services/api-endpoints.service';
import { DataDTO } from 'src/app/services/dto/image.dto';
import { ProgramDTO } from 'src/app/services/dto/program.dto';

@Component({
  selector: 'app-listing',
  templateUrl: './listing.component.html',
  styleUrls: ['./listing.component.css']
})
export class ListingComponent implements OnInit {

  bg: string;

  @Input()
  item: ProgramDTO;

  constructor(public appService: AppService, private endpointsService: ApiEndpointsService) {
  }

  ngOnInit(): void {
    this.bg = this.endpointsService.createUrlImageThumbnail(this.item.images[0].directus_files_id, 930, 618);
  }

  public addToFavorites() {
    this.appService.addProgramToFavorites(this.item.id);
  }

}
