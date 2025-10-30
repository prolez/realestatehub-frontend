import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.css']
})
export class ErrorComponent implements OnInit {

  constructor(private titleService: Title) { }

  ngOnInit(): void {
    // Modification du document title
    this.titleService.setTitle("Cette page n'existe pas | votre_compagnie");
  }

}
