import { Component, ElementRef, Input, OnInit, Output, ViewChild, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import {
  MatAutocomplete,
  MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import { debounceTime, switchMap, tap } from 'rxjs/operators';
import { ZipCodeDTO, ZipCodeGroups } from 'src/app/services/dto/location.dto';
import { GeoService } from 'src/app/services/geo.service';
import { LocationInputForm } from './locationinput.form';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { LocationDTO, DepartmentDTO } from 'src/app/services/dto/location.dto';
import { GeoDTO } from 'src/app/services/dto/geo.dto';

@Component({
  selector: 'app-locationinput',
  templateUrl: './locationinput.component.html',
  styleUrls: ['./locationinput.component.css'],
})
export class LocationinputComponent implements OnInit {
  @Input('locations') set locations(data: GeoDTO[]) {
    if (data && data.length > 0) {
      this.zipCodes = [];
      data.forEach((location) => {
        this.zipCodes.push({
          name: location.nom,
          slug: location.slug,
          code: +location.code
        });
      });
    }
  }

  @Input()
  variant = false;

  @Output()
  locationOutput = new EventEmitter<ZipCodeDTO[]>();

  form: FormGroup;
  zipCodeGroups: ZipCodeGroups[] = [];
  isLoading = false;
  visible = true;
  selectable = true;
  removable = true;
  separatorKeysCodes: number[] = [ENTER, COMMA];
  zipCodes: ZipCodeDTO[] = [];

  @ViewChild('localityInput') localityInput: ElementRef<HTMLInputElement>;
  @ViewChild('auto') matAutocomplete: MatAutocomplete;

  constructor(
    private fb: FormBuilder,
    private geoService: GeoService
  ) {}

  selected(event: MatAutocompleteSelectedEvent): void {
    const viewValue = (event.option.viewValue || '').trim();
    if (viewValue && viewValue !== 'Loading...') {
      // TODO controle des doublons à changer
      if (!this.zipCodes.find((zipCode) => viewValue.includes(zipCode.name))) {
        this.zipCodes.push(event.option.value);
        this.locationOutput.emit(this.zipCodes);
      }
    }
    this.localityInput.nativeElement.value = '';
    this.form.get('zipCodes').setValue(null);
  }

  ngOnInit() {
    this.form = this.createForm({
      zipCodes: null,
    });

    this.form
      .get('zipCodes')
      .valueChanges.pipe(
        debounceTime(500),
        tap(() => {
          this.zipCodeGroups = [];
          this.isLoading = true;
        }),
        switchMap((value: string) => this.filterValue(value))
      )
      .subscribe((data) => {
        if (data) {
          this.isLoading = false;

          if (data[0] && data[0].length > 0) {
            this.zipCodeGroups.push({
              name: 'Département',
              zipCodes: data[0].map(item => {
                return {
                  name: item.name,
                  slug: item.name_slug,
                  code: item.code
                };
              })
            });
          }
          if (data[1] && data[1].length > 0) {
            this.zipCodeGroups.push({
              name: 'Ville',
              zipCodes: data[1].map(item => {
                return {
                  name: item.city,
                  slug: item.city_slug,
                  code: +item.zipcode
                };
              })
            });
          }
        }
      });
  }

  remove(location: ZipCodeDTO): void {
    // TODO a refaire
    const index = this.zipCodes.indexOf(location);

    if (index >= 0) {
      this.zipCodes.splice(index, 1);
      this.locationOutput.emit(this.zipCodes);
    }
  }

  private createForm(model: LocationInputForm): FormGroup {
    return this.fb.group(model);
  }

  private resetForm(): void {
    this.form.reset({ zipCodes: null, seniority: null, price: null });
  }

  private filterValue(value: string) {
    if (!value || (value && value.length < 2)) {
      this.isLoading = false;
      return Promise.resolve();
    } else {
      if (this.stringIsNumber(value)) {
        return Promise.all([
          value.length === 2
            ? this.geoService.suggestDepartementsByCode(value)
            : null,
          value.length > 2 ? this.geoService.suggestVillesByCP(value) : null
        ]);
      } else {
        return Promise.all([
          this.geoService.suggestDepartements(this.lowerCaseAndRemoveDiacritics(value)),
          this.geoService.suggestVilles(this.lowerCaseAndRemoveDiacritics(value))
        ]);
      }
    }
  }

  private stringIsNumber(value: string) {
    let x = +value; // made cast obvious for demonstration
    return x.toString() === value;
  }

  displayFn(zc: ZipCodeDTO, withCp: boolean): string {
    if (zc) {
      return (
        zc.name +
        (withCp
          ? ' (' + zc.code + ')'
          : '')
      );
    }
    return '';
  }

  public reset() {
    this.resetForm();
    this.locationOutput.emit(this.zipCodes);
  }

  private lowerCaseAndRemoveDiacritics(originalText: string) {
    return originalText
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/'/g, '-')
      .replace(/ - /g, "-")
      .replace(/ /g, '-')
      .toLowerCase();
  }

}
