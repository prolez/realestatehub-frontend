import { Component, OnInit } from '@angular/core';
import { AppService } from 'src/app/app.service';
import { ApiEndpointsService } from 'src/app/services/api-endpoints.service';
import { ProgramDTO } from 'src/app/services/dto/program.dto';
import { PropertiesService } from 'src/app/services/properties.service';

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css'],
})
export class ContentComponent implements OnInit {

  public programs: ProgramDTO[];

  constructor(
    public appService: AppService,
    public endpointsService: ApiEndpointsService,
    private propertiesService: PropertiesService
  ) {}

  ngOnInit(): void {
    const ids = this.appService.Data.favorites;
    if (ids.length === 0) {
      return;
    }
    this.propertiesService
      .getPrograms({
        inIds: ids,
      })
      .then((data) => {
        this.programs = data;
        // Suppression des favories dont les programmes sont archivés
        const toRemove = ids.filter(id => !this.programs.some(d => id == d.id));
        toRemove.forEach(tr => {
          this.removeToFavorites(tr);
        });
      });

  }

  public removeToFavorites(id: number) {
    this.programs = this.programs.filter(p => p.id !== id);
    this.appService.removeProgramToFavorites(id);
  }
}
