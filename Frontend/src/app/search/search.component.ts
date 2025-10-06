import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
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
