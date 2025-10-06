import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';
import * as bootstrap from 'bootstrap';


@Component({
  selector: 'app-customerstatus',
  templateUrl: './customerstatus.component.html',
  styleUrls: ['./customerstatus.component.css']
})
export class CustomerstatusComponent {
  constructor(private foundservice:LostandfoundService, private router:Router,private toastr: NgToastService){}

  model:any={};
  document:any=[]


  
  path=''

ngOnInit(){
const url = window.location.pathname
this.path = url.split('/')[1]
}



  
  onSubmit()
  {
  sessionStorage.setItem("refcode",this.model.refcode)
  const refcode=sessionStorage.getItem("refcode")
   setTimeout(() => {
    const myModal = document.getElementById('myModal');
    if (myModal instanceof HTMLElement) {
      const modal = new Modal(myModal);
      modal.hide();
    }
  }, 100); // Adjust the delay time as needed

  // Update the route without refreshing the page
  location.assign('/' + this.path +'/customersearch');
  this.model.refcode =""
  
  }


  Search(){
    sessionStorage.setItem("refid",this.model.refcode)
    const refid=sessionStorage.getItem("refid")
    setTimeout(() => {
     const myModals = document.getElementById('myModals');
     if (myModals instanceof HTMLElement) {
       const modal = new Modal(myModals);
       modal.hide();
     }
   }, 100); // Adjust the delay time as needed
 
   location.assign('/' + this.path +'/customerdocument');
   this.model.refcode =""

   
   }

   submit(){
    this.foundservice.AddCustomerRecv(this.model)
    .subscribe({
      next:(data)=>{
        this.toastr.success({
          detail: 'Update',
          summary: 'Updated Successfully',
          position: 'tr',
          duration: 1000,
      
        });
    
        this.model.refcode=''
        this.model.customer=''
      }
    })
  }

}

