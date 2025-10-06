import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertyteamComponent } from './propertyteam.component';

describe('PropertyteamComponent', () => {
  let component: PropertyteamComponent;
  let fixture: ComponentFixture<PropertyteamComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PropertyteamComponent]
    });
    fixture = TestBed.createComponent(PropertyteamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
