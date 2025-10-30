import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoritesbtnComponent } from './favoritesbtn.component';

describe('FavoritesbtnComponent', () => {
  let component: FavoritesbtnComponent;
  let fixture: ComponentFixture<FavoritesbtnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FavoritesbtnComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FavoritesbtnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
