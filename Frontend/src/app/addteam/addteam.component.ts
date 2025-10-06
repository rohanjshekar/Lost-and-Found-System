import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';


@Component({
  selector: 'app-addteam',
  templateUrl: './addteam.component.html',
  styleUrls: ['./addteam.component.css']
})
export class AddteamComponent {
  constructor(
    private foundservice: LostandfoundService,
    private toastr: NgToastService
  ) {}

  model: any = {};
  nlst: any = [];
  errormessage: string = '';
  Tlst:any=[]
  updateflag : boolean = false
  team:boolean=false

  ngOnInit():void{
    this.getTeam()
  }
  
  onSubmit()
  {
    if (!this.model.name || !this.model.tid || !this.model.email || !this.model.mobile || !this.model.address  ) {
      this.toastr.error({
        detail: 'Error',
        summary: 'All fields are required',
        position: 'tr',
        duration: 3000,
      });
    } else {
    if(this.updateflag==false)
    {
      this.foundservice.AddTeam(this.model)
      .subscribe({
        next: (data) => {
          this.toastr.success({
            detail: 'Success',
            summary: 'Added Successfully',
            position: 'tr',
            duration: 1000,
          });
          this.clearAll()
          this.getTeam()
        },
        error: (err) => {
          this.toastr.error({
            detail: 'Error',
            summary: err.error,
            position: 'tr',
            duration: 3000,
          });
          console.log(err);
        },
      });
    }
    else
    {
      this.foundservice.UpdateTeam(this.model)
      .subscribe({
        next:(data)=>{
          this.toastr.success({
            detail: 'Update',
            summary: 'Updated Successfully',
            position: 'tr',
            duration: 1000,
          });
       this.clearAll()
       this.getTeam()
        }
      })
    }
  }
  }

  
  Update(lst:any)
  { 
    this.model=Object.assign({},lst);
    this.updateflag = true
    this.team = true
  }

  Delete(lst:any){
    const id=lst.tid
    this.foundservice.DeleteTeam(id)
    .subscribe({
      next:(data)=>{
        this.toastr.success({
          detail: 'Delete',
          summary: 'Deleted Successfully',
          position: 'tr',
          duration: 1000     
        });
        this.clearAll()
        this.getTeam()
      }
    })
  }


  clearAll(){
    this.model.name = '';
    this.model.tid = '';
    this.model.address = '';
    this.model.mobile = '';
    this.model.email = '';
  }

  getTeam(){
    this.foundservice.GetTeamAll()
    .subscribe({
      next:(data)=>{
        this.Tlst=data as any[]
      }
    })
  }

}
