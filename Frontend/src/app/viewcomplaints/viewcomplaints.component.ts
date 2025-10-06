import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-viewcomplaints',
  templateUrl: './viewcomplaints.component.html',
  styleUrls: ['./viewcomplaints.component.css']
})
export class ViewcomplaintsComponent {
  complaints: any[] = [];

  constructor(private foundservice: LostandfoundService, private toastr: NgToastService) {}

  ngOnInit(): void {
    this.loadComplaints();
  }

  loadComplaints() {
    this.foundservice.getAllComplaints().subscribe({
      next: (data) => {
        this.complaints = data as any[];
      },
      error: (err) => {
        console.error('Error fetching complaints: ', err);
      }
    });
  }

  updateComplaint(complaint: any) {
    complaint.status = 'Item founded, Contact respective station for further details';
    this.foundservice.UpdateComplaint(complaint.id, complaint.status).subscribe({
      next: (data) => {
        this.toastr.success({
          detail: 'Status Updated Successfully',
          summary: 'Success',
          position: 'tr',
          duration: 1000,
        });
      },
      error: (err) => {
        this.toastr.error({
          detail: 'Error updating status',
          summary: 'Error',
          position: 'tr',
          duration: 1000,
        });
        console.error('Error updating status: ', err);
      }
    });
  }
}