import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-metro',
  templateUrl: './metro.component.html',
  styleUrls: ['./metro.component.css']
})
export class MetroComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService,
  ) {}

  model:any={}
  img:any=[]

  ngOnInit():void{

    sessionStorage.setItem("metroid", this.model.mid);
    const type=sessionStorage.getItem("types")
    this.foundservice.GetType(type)
    .subscribe({
      next:(data)=>{
        this.img=data as any[]
      }
    })

  }


  Goto(mid:any)
  {
    sessionStorage.setItem("mid", mid)
    this.router.navigate(['dashboard/red'])
  }
}
