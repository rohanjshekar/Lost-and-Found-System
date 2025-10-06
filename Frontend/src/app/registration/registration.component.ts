import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';
import { ThisReceiver } from '@angular/compiler';


@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
  Date: any;

  constructor(private foundservice:LostandfoundService, private router:Router,private toastr: NgToastService){}

  model:any={};
  current=1
  errormessage:string=""
  selectedOption: any;
  isclick=false
  station:any=[]
  Rlst:any=[]
  codes:any=""
other:string=''

  ngOnInit(): void {
    const sid = sessionStorage.getItem("sid");

    const id=sessionStorage.getItem("UserId")
    this.foundservice.GetMasterbyid(id)
    .subscribe({
      next:(data)=>{
        this.model.typeofstation=data.msid + ' - ' +data.master + ' - ' +  data.typeofstation;
   
      }
     
    })

   
    this.foundservice.GetRegistration(sid)
    .subscribe({
      next:(data)=>{
        this.Rlst=data as any[]
      }
     
    })


    function getRandomNumber(min: number, max: number): number {
      return Math.floor(Math.random() * (max - min) + min);
    }
    
    // Example usage
    const randomNumber = getRandomNumber(100, 999);
    this.model.regid=randomNumber

 
this.foundservice.Getstationid(sid)
  .subscribe({
    next: (data) => {
      this.station = data as any[];
        const code=this.station[0].code
        this.model.cname=this.station[0].name;
      
        const currentDate = new Date();
        const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
        const day = currentDate.getDate().toString().padStart(2, '0');
        const year = currentDate.getFullYear();

        const codes = code + '-0000' + randomNumber + '-' + month + '-' + day + '-' + year;

        this.model.refcode = codes;
     
       
      
    }
    
  });

    
  }


  getFile(e: any) {
    const file = e.target.files[0]
    this.model.filename = file.name
    const reader = new FileReader();
    reader.readAsDataURL(file)
    reader.onload = () => {
      this.model.image1 = reader.result as string
    }
  }
  getFiles(e: any) {
    const file = e.target.files[0]
    this.model.filename1 = file.name
    const reader = new FileReader();
    reader.readAsDataURL(file)
    reader.onload = () => {
      this.model.image2 = reader.result as string
    }
  }
  edit:boolean=false

  onSubmit() {
 
      const id = sessionStorage.getItem("sid");
      this.model.sid = id;
      const status = 'Lost';
      this.model.status = status;
      this.model.logedby = this.model.typeofstation;
      const sid = sessionStorage.getItem("sid");
      if (!this.edit) {
        this.foundservice.AddRegistration(this.model).subscribe({
          next: (data) => {
            this.toastr.success({
              detail: data,
              summary: 'Referencecode : ' + this.model.refcode,
              position: 'tr',
              duration: 4000
            });
            this.model.item = '';
            this.model.location = '';
            this.model.foundby = '';
            this.model.logedby = '';
            this.model.recievedby = '';
  
            this.foundservice.GetRegistration(sid).subscribe({
              next: (data) => {
                this.Rlst = data as any[];
              }
            });
          }
        });
      } else {
        const regid = this.model.regid;
        this.foundservice.UpdateRegbyId(regid, this.model).subscribe({
          next: (data) => {
            this.toastr.success({
              detail: data,
              summary: data,
              position: 'tr',
              duration: 2000
            });
            this.model = '';
          }
        });
      }
    
  }
  
  update(list:LostandfoundService)
  {
    this.model=Object.assign({},list);
    this.model.typeofstation = this.model.logedby;
    this.model.typeofstation=this.model.logedby;
    this.edit=true
 
  }

}