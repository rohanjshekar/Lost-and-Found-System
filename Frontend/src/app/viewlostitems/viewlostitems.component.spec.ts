import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewlostitemsComponent } from './viewlostitems.component';

describe('ViewlostitemsComponent', () => {
  let component: ViewlostitemsComponent;
  let fixture: ComponentFixture<ViewlostitemsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewlostitemsComponent]
    });
    fixture = TestBed.createComponent(ViewlostitemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
