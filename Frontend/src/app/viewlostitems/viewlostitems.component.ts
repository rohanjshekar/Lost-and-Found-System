import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-viewlostitems',
  templateUrl: './viewlostitems.component.html',
  styleUrls: ['./viewlostitems.component.css']
})
export class ViewlostitemsComponent {

  constructor(private foundservice:LostandfoundService, private router:Router,private toastr: NgToastService){}

  Rlst:any=[]
  model:any={}

  ngOnInit():void{
    const item=sessionStorage.getItem("item");
    const date=sessionStorage.getItem("date");
    const refcode=sessionStorage.getItem("refcode");
    this.foundservice.GetFound(item,date,refcode)
    .subscribe({
      next:(data)=>{
        this.Rlst=data as any[]
      }
    })
  }
  

}
