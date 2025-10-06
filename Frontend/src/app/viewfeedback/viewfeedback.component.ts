import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';

@Component({
  selector: 'app-viewfeedback',
  templateUrl: './viewfeedback.component.html',
  styleUrls: ['./viewfeedback.component.css']
})
export class ViewfeedbackComponent {
  constructor(private foundservice: LostandfoundService) {}

  flist: any = [];

  ngOnInit():void{
    this.foundservice.GetFeedback()
    .subscribe({
      next:(data)=>{
        this.flist=data as any[]
      }
    })
  }
}