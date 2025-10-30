import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlueContactComponent } from './bluecontact.component';

describe('BluectaComponent', () => {
  let component: BlueContactComponent;
  let fixture: ComponentFixture<BlueContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BlueContactComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BlueContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
