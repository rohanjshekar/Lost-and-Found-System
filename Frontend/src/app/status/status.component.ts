import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';
import * as bootstrap from 'bootstrap';
@Component({
  selector: 'app-status',
  templateUrl: './status.component.html',
  styleUrls: ['./status.component.css']
})
export class StatusComponent {
  
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}

 model:any={}
  Rlst:any=[]
  staffid:string=''
  staffname:string=''
  
 ngOnInit():void{
  const id = sessionStorage.getItem("UserId");
  this.foundservice.GetMatserbyids(id)
    .subscribe({
      next: (data) => {
        this.model.msid = data[0].msid;
        this.model.master=data[0].master
        
      }
    });
 }

 goto()
 {
  sessionStorage.setItem("mastersid",this.model.sid)
  const mastersid=sessionStorage.getItem("mastersid")
   setTimeout(() => {
    const myModals = document.getElementById('myModals');
    if (myModals instanceof HTMLElement) {
      const modal = new Modal(myModals);
      modal.hide();
    }
  }, 100); // Adjust the delay time as needed

  // Update the route without refreshing the page
  location.assign('/dashboard/lost');
 }


 submit(){

 
  this.foundservice.AddStationRecv(this.model)
  .subscribe({
    next:(data)=>{
      this.toastr.success({
        detail: 'Update',
        summary: 'Updated Successfully',
        position: 'tr',
        duration: 1000,
    
      });

      this.model.msid=''
      this.model.master=''
      this.model.refcode=''
    }
  })
 
 
}

}
