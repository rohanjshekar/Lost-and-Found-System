import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-userregistration',
  templateUrl: './userregistration.component.html',
  styleUrls: ['./userregistration.component.css'],
})
export class UserregistrationComponent {
  model: any = {};

  constructor(
    private service: LostandfoundService,
    private toastr: NgToastService,
    private router: Router
  ) {}

  ngOnInIt() {}

  getFile(e: any) {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      this.model.document = reader.result as string;
    };
  }

  registerUser() {
    debugger
    if (
      !this.model.username ||
      !this.model.password ||
      !this.model.address ||
      !this.model.mobile ||
      !this.model.email || 
      !this.model.document
    ) {
      alert('All Fields are Required');
    } else {
      this.service.UserRegistration(this.model).subscribe({
        next: (data) => {
          this.toastr.success({
            detail: 'Success',
            summary: 'Registered Successfully',
            position: 'tr',
            duration: 1000,
          });
          this.router.navigate(["/"])
        },
      });
    }
  }
}
