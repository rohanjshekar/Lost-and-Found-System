import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { error } from 'jquery';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent {
  constructor(private foundservice: LostandfoundService, private toastr: NgToastService) {}
  model: any = {};
  flist: any = [];
  filterList : any = []

  ngOnInit():void{
   this.getFeedback()
  }

  onSubmit(){
    this.model.email = sessionStorage.getItem("UserId")
    this.foundservice.AddFeedback(this.model)
    .subscribe({
      next:(data)=>{
        this.toastr.success({
          detail: 'Success',
          summary: ' Successfully',
          position: 'tr',
          duration: 1000,
        });
        
        this.model.feedback=''
       this.getFeedback()
      },
      error: (err=>{
        this.toastr.error({
          detail: 'Error',
          summary: err.error,
          position: 'tr',
          duration: 1000,
        });
        console.log(err);
        this.model.feedback=''
        
      })

    })
  
  }


  getFeedback(){
    this.foundservice.GetFeedback()
    .subscribe({
      next: (data) => {
        this.flist = data as any[];
        this.filterList = this.flist.filter((item : any) => item.email === sessionStorage.getItem("UserId"));
      },
    })
  }
}
