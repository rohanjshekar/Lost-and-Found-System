import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}

  model: any = {};
  mlst: any = [];
  errormessage: string = '';

  ngOnInit():void{
    this.foundservice.GetMetroType()
    .subscribe({
      next:(data)=>{
        this.mlst=data as any[]
        console.log(data);
      }
    })
  }
  goto(lst:any)
  {
   sessionStorage.setItem("types",lst)
    this.router.navigate(['dashboard/metro'])
  }
}
