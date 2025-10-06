import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}

  model: any = {UserType:""};

  ngOnInit(): void {}

  ulist: any = ["Admin", "Station Master", "Property Team", "User"  ];

  onSubmit() {
    debugger;
    if (!this.model.email || !this.model.password || !this.model.UserType) {
      this.toastr.error({
        detail: 'Error',
        summary: 'All Fields are Required',
        position: 'tr',
        duration: 2000,
      });
    }
    sessionStorage.setItem('UserId', this.model.email);
      this.foundservice.LoginVerify(this.model)
      .subscribe({
        next: (data) => {
          if (this.model.UserType == "Admin") {
            this.router.navigate(['/admin']);
          } else if (this.model.UserType == "Station Master") {
            this.router.navigate(['/dashboard']);
          } else if (this.model.UserType == "Property Team") {
            this.router.navigate(['/team']);
          } else if(this.model.UserType == "User") {
            this.router.navigate(["/userdashboard"])
          }
          this.toastr.success({
            detail: 'Success',
            summary: "Login Successfully",
            position: 'tr',
            duration: 1000,
          })
      },
      error : (err)=>{
        this.toastr.error({
          detail: 'Error',
          summary: 'Invalid Credential',
          position: 'tr',
          duration: 2000,
        });
      
      }
    })
  }
}
