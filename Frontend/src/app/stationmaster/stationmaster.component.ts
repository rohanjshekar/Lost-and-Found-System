import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';
import { error } from 'jquery';

@Component({
  selector: 'app-stationmaster',
  templateUrl: './stationmaster.component.html',
  styleUrls: ['./stationmaster.component.css'],
})
export class StationmasterComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}

  model: any = {};
  ulist: any = [];
  currentstation = null;
  nlst: any = [];
  master: boolean = false;
  flag: boolean = false;

  ngOnInit(): void {
    this.foundservice.getAllStations().subscribe({
      next: (data) => {
        console.log(data);
        this.ulist = data as any[];
      },
    });
    this.getMaster();   
  }

  
  edit = false;

  onSubmit() {
    if (
      !this.currentstation ||
      !this.model.master ||
      !this.model.msid ||
      !this.model.email ||
      !this.model.typeofstation
    ) 
    {
      this.toastr.error({
        detail: 'Error',
        summary: 'All fields are required',
        position: 'tr',
        duration: 3000,
      });
    } 
        
    else {
      if (!this.edit) {
        // Add new master
        this.model.sid = this.currentstation;
        this.foundservice.AddMaster(this.model).subscribe({
          next: (data) => {
            this.toastr.success({
              detail: 'Success',
              summary: 'Added Successfully',
              position: 'tr',
              duration: 1000,
            });
            this.clearAll();
            this.getMaster();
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
      } else {
        // Edit existing master
        this.model.sid = this.currentstation;
        this.foundservice.Editmaster(this.model).subscribe({
          next: (data) => {
            this.toastr.success({
              detail: 'Update',
              summary: 'Updated successfully',
              position: 'tr',
              duration: 1000,
            });
            this.clearAll();
            this.getMaster();
          },
        });
      }
    }
  }

  Update(lst: any) {
    this.edit = true;
    this.master = true;
    this.model = { ...lst };
    this.currentstation = lst.sid;
  }

  Delete(lst: any) {
    debugger;
    const id = lst.msid;
    this.foundservice.DeleteMaster(id).subscribe({
      next: (data) => {
        this.toastr.success({
          detail: 'Delete',
          summary: 'Deleted Successfully',
          position: 'tr',
          duration: 1000,
        });

        this.clearAll();
        this.getMaster();
      },
    });
  }

  clearAll() {
    this.model.master = '';
    this.currentstation = null;
    this.model.typeofstation = '';
    this.model.msid = '';
    this.model.email = '';
  }

  getMaster() {
    this.foundservice.GetMasters().subscribe({
      next: (data) => {
        this.nlst = data as any[];
      },
    });
  }
}
