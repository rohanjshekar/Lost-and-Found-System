import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerstatusComponent } from './customerstatus.component';

describe('CustomerstatusComponent', () => {
  let component: CustomerstatusComponent;
  let fixture: ComponentFixture<CustomerstatusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CustomerstatusComponent]
    });
    fixture = TestBed.createComponent(CustomerstatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
