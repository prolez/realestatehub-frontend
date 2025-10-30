import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(
    private titleService: Title
    ) { }

  ngOnInit(): void {
    // Modification du document title
    this.titleService.setTitle('Immobilier neuf | votre_compagnie');
  }

}
