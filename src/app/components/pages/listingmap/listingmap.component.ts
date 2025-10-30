import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-listingmap',
  templateUrl: './listingmap.component.html',
  styleUrls: ['./listingmap.component.css']
})
export class ListingmapComponent implements OnInit {

  constructor(
    private titleService: Title
  ) { }

  ngOnInit(): void {
    // Modification du document title
    this.titleService.setTitle('Les programmes | votre_compagnie');
  }

}
