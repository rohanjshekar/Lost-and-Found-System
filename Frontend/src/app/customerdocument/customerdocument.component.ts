import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customerdocument',
  templateUrl: './customerdocument.component.html',
  styleUrls: ['./customerdocument.component.css']
})
export class CustomerdocumentComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}

  Dlist:any=[]


  ngOnInit():void{
    debugger
    const refid=sessionStorage.getItem("refid")
    this.foundservice.Getdocument(refid)
    .subscribe({
      next:(data)=>{
        this.Dlist=data as any[]
        console.log(data)
      },
      error(err) {
          console.log(err);
          
      },
    })
   
  }
}
