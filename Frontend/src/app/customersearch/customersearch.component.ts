import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';
import html2canvas from 'html2canvas';
import { listStyleImage } from 'html2canvas/dist/types/css/property-descriptors/list-style-image';

@Component({
  selector: 'app-customersearch',
  templateUrl: './customersearch.component.html',
  styleUrls: ['./customersearch.component.css']
})
export class CustomersearchComponent {

  constructor(private foundservice:LostandfoundService, private router:Router,private toastr: NgToastService){}

  Rlst:any=[]
  model:any={}
  isclick=false
  refcode:string=''
  ngOnInit():void{
    const refcode=sessionStorage.getItem("refcode")
    this.foundservice.GetRegbyRefcode(refcode)
    .subscribe({
      next:(data)=>{
        this.Rlst=data as any[]
       
      }
    })
  }
  captureScreenshot() {
    const element = document.documentElement;
  
    html2canvas(element).then(canvas => {
      // Convert the canvas to an image
      const screenshot = canvas.toDataURL('image/png');
  
      // Create a link element to download the image
      const link = document.createElement('a');
      link.href = screenshot;
      link.download = 'screenshot.png';
      link.click();
    });
  }
  Customerclick()
  {
    this.isclick=true
  }
  getFile(e: any) {
    debugger;
    const file = e.target.files[0];
    this.model.filename = file.name;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      this.model.document = reader.result as string;
    };
  }
  

  Upload(list:any)
  {
    debugger;
    this.model.refcode=list.refcode
    this.foundservice.AddDocument(this.model)
    .subscribe({
      next:(data)=>{
        this.toastr.success({
          detail: 'Success',
          summary: 'Added Successfully',
          position: 'tr',
          duration: 1000,
        });
      }
    })
  }
}

