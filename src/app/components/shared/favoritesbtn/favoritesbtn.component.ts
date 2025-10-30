import { Component, OnInit } from '@angular/core';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-favoritesbtn',
  templateUrl: './favoritesbtn.component.html',
  styleUrls: ['./favoritesbtn.component.css']
})
export class FavoritesbtnComponent implements OnInit {

  constructor(public appService: AppService) {
  }

  ngOnInit(): void {
  }

}
