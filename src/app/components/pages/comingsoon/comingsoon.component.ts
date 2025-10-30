import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-comingsoon',
  templateUrl: './comingsoon.component.html',
  styleUrls: ['./comingsoon.component.css'],
})
export class ComingsoonComponent implements OnInit {
  formData: FormGroup;

  constructor(
    private titleService: Title,
    private builder: FormBuilder
  ) {}
  images = [
    { img: 'assets/img/coming-soon/1.jpg' },
    { img: 'assets/img/coming-soon/2.jpg' },
    { img: 'assets/img/coming-soon/3.jpg' },
  ];
  // Settings
  settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    dots: true,
    dotsClass: 'd-flex slick-dots',
  };

  ngOnInit(): void {
    // Modification du document title
    this.titleService.setTitle('Arrive bientôt | votre_compagnie');
    this.formData = this.builder.group({
      email: new FormControl('', [
        Validators.compose([Validators.required, Validators.email]),
      ]),
    });
  }

  postMessage(values) {
    if (!this.formData.valid) return;

    const params = {
      "subject": "Souscription à la newsletter",
      "text": "De: " + values["email"] + "\n"
    };
  }
}
