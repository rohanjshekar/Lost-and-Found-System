import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationdashboardComponent } from './stationdashboard.component';

describe('StationdashboardComponent', () => {
  let component: StationdashboardComponent;
  let fixture: ComponentFixture<StationdashboardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StationdashboardComponent]
    });
    fixture = TestBed.createComponent(StationdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
