import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertystatusComponent } from './propertystatus.component';

describe('PropertystatusComponent', () => {
  let component: PropertystatusComponent;
  let fixture: ComponentFixture<PropertystatusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PropertystatusComponent]
    });
    fixture = TestBed.createComponent(PropertystatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
