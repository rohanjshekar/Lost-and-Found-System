import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewcomplaintsComponent } from './viewcomplaints.component';

describe('ViewcomplaintsComponent', () => {
  let component: ViewcomplaintsComponent;
  let fixture: ComponentFixture<ViewcomplaintsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewcomplaintsComponent]
    });
    fixture = TestBed.createComponent(ViewcomplaintsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
