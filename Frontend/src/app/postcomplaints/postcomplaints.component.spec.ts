import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostcomplaintsComponent } from './postcomplaints.component';

describe('PostcomplaintsComponent', () => {
  let component: PostcomplaintsComponent;
  let fixture: ComponentFixture<PostcomplaintsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PostcomplaintsComponent]
    });
    fixture = TestBed.createComponent(PostcomplaintsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
