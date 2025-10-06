import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-postcomplaints',
  templateUrl: './postcomplaints.component.html',
  styleUrls: ['./postcomplaints.component.css']
})
export class PostcomplaintsComponent {
  constructor(private foundservice: LostandfoundService, private toastr: NgToastService) {}
  model: any = {};
  ulist: any = [];
  currentstation=null
  complaints: any[] = [];

  ngOnInit(): void {
    this.foundservice.getAllStations()
    .subscribe({
      next:(data)=>{
        this.ulist=data as any[]
      }
    })
    this.getComplaints();
  }

  getComplaints(){
    this.foundservice.getAllComplaints()
    .subscribe({
      next: (data) => {
        this.complaints = data as any[];
        this.filterComplaintsByUser();
      },
      error: (err) => {
        console.error('Error fetching complaints: ', err);
      }
    });
  }
  
  filterComplaintsByUser() {
    const userEmail = sessionStorage.getItem("UserId");
    if (!userEmail) {
      console.error('User email not found in sessionStorage');
      return;
    }
    this.complaints = this.complaints.filter(complaint => complaint.email === userEmail);
  }

  getFile(e: any) {
    const file = e.target.files[0];
    this.model.filename = file.name;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      this.model.image = reader.result as string;
    };
  }


  submitComplaint(){
    this.model.email = sessionStorage.getItem("UserId")
    this.model.station = this.currentstation;
    this.model.status = "Pending";
    this.foundservice.PostComplaint(this.model)
    .subscribe({
      next:(data)=>{
        this.toastr.success({
          detail: 'Success',
          summary: ' Successfully',
          position: 'tr',
          duration: 1000,
        });
        this.getComplaints();
        this.model.description='';
        this.model.date="";
        this.model.image=""
        this.currentstation=null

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
}
