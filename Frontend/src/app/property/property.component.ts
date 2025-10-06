import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';
@Component({
  selector: 'app-property',
  templateUrl: './property.component.html',
  styleUrls: ['./property.component.css']
})
export class PropertyComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}
  
model:any={}

submit(){
  this.foundservice.AddPropertyRecieved(this.model)
  .subscribe({
    next:(data)=>{
      this.toastr.success({
        detail: 'Update',
        summary: 'Updated Successfully',
        position: 'tr',
        duration: 1000,
    
      });
      this.model.refcode=''
      this.model.tid=''
      this.model.name=''
    }
  })
  
}
}
