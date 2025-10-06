import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-addstation',
  templateUrl: './addstation.component.html',
  styleUrls: ['./addstation.component.css']
})
export class AddstationComponent {
  constructor(
    private foundservice: LostandfoundService,
    private toastr: NgToastService
  ) {}

  model: any = {};
  ulist: any = [];
  currentstation=null
  nlst:any=[]
  dplist:any=[]
  currentline=null

  ngOnInit(): void {
    this.foundservice.GetMetro()
    .subscribe({
      next:(data)=>{
        this.ulist=data as any[]
      }
    })
    this.GetAllStations()
  }

  onSubmit() {
    if (!this.model.name || !this.currentstation || !this.model.code ) {
      this.toastr.error({
        detail: 'Error',
        summary: 'All fields are required',
        position: 'tr',
        duration: 3000,
      });
    } else {
    if(this.model.sid==undefined)
    {
      this.model.mid=this.currentstation
      this.foundservice.AddStation(this.model).subscribe({
        next: (data) => {
          this.toastr.success({
            detail: 'Success',
            summary: 'Added Successfully',
            position: 'tr',
            duration: 1000,
          });
          this.model.mid = '';
          this.model.name = '';
          this.currentstation=null
          this.model.code=''
         this.GetAllStations()
        },
      });
    }
    else
    {
      this.model.mid=this.currentstation
      this.foundservice.UpdateStation(this.model)
      .subscribe({
        next:(data)=>{
          this.toastr.success({
            detail: 'Update',
            summary: 'Updated Successfully',
            position: 'tr',
            duration: 1000, 
          });
          this.model.mid = '';
          this.model.name = '';
          this.currentstation=null;
          this.model.code=''
        }
      })
    }
    }
  }

  GetAllStations()
  {
    this.foundservice.getAllStations()
      .subscribe({
        next: (data) => {
          this.nlst = data as any[];
          this.dplist = data as any[];
        }
      });
  }

  onload(){
    const dlist = this.nlst
    if(this.currentline==null){
      this.nlst = dlist
    }
    else{
      this.dplist = dlist.filter((station:any)=>station.mid==this.currentline)
    }
  }

  Update(lst:any)
  {
    debugger
    this.model={...lst}
    this.currentstation=lst.mid
  }



  Delete(lst:any)
  {debugger
    const id=lst.sid
    this.foundservice.DeleteStation(id)
    .subscribe({
      next:(data)=>{
        this.toastr.success({
          detail: 'Delete',
          summary: 'Deleted Successfully',
          position: 'tr',
          duration: 1000,          
        });
        
        this.model.mid = '';
        this.model.name = '';
        this.currentstation=null
       
      }
    })
  }
}
