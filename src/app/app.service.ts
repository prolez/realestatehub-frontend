import { literal } from '@angular/compiler/src/output/output_ast';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProgramDTO } from 'src/app/services/dto/program.dto';
import { PropertyDTO } from './services/dto/property.dto';

export class Data {
  constructor(public favorites: number[], public searchs: string[]) {}
}

@Injectable({
  providedIn: 'root',
})
export class AppService {
  public Data = new Data(
    [], // favorites
    [] // searchs
  );

  constructor(private snackBar: MatSnackBar) {
    this.Data.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    // Vérifier si les annonces sont tjs en ligne
  }

  public addProgramToFavorites(id: number) {
    if (this.isProgramNotInFavorites(id)) {
      this.Data.favorites.push(id);
      localStorage.setItem('favorites', JSON.stringify(this.Data.favorites));
      // this.snackBar.open(
      //   'Le programme "' + program.title + '" a été ajouté a vos favoris.',
      //   '×',
      //   {
      //     verticalPosition: 'top',
      //     duration: 3000,
      //     direction: 'ltr',
      //   }
      // );
    }
  }

  public removeProgramToFavorites(id: number) {
    this.Data.favorites.splice(this.Data.favorites.indexOf(id), 1);
    localStorage.setItem('favorites', JSON.stringify(this.Data.favorites));
  }

  public isProgramNotInFavorites(id: number) {
    return !this.Data.favorites.filter((item) => item == id)[0]
  }

  // private toLiteProgramDTO(program: ProgramDTO): any {
  //   const { description, coordinates, badges, pills, properties, ...lite } = program;
  //   return lite;
  // }
}
