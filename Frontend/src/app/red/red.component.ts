import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-red',
  templateUrl: './red.component.html',
  styleUrls: ['./red.component.css']
})
export class RedComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}


  model: any = {}
  plst:any=[]
  term:string=""
  isclick=false
  ngOnInit(): void {
    const id=sessionStorage.getItem("mid");
    this.foundservice.GetStationId(id)
    .subscribe({
      next:(data)=>{
   
        this.plst = data as any[]
      }
    })
  }

 
  Goto(sid:any)
  {
    sessionStorage.setItem("sid", sid)
    this.router.navigate(['dashboard/registration'])
  }
}


