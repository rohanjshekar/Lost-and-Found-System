import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationmasterComponent } from './stationmaster.component';

describe('StationmasterComponent', () => {
  let component: StationmasterComponent;
  let fixture: ComponentFixture<StationmasterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StationmasterComponent]
    });
    fixture = TestBed.createComponent(StationmasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
