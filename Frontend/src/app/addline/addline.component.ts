import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addline',
  templateUrl: './addline.component.html',
  styleUrls: ['./addline.component.css'],
})
export class AddlineComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}

  model: any = {};
  nlst: any = [];

  ngOnInit(): void {
    this.foundservice.GetMetro().subscribe({
      next: (data) => {
        this.nlst = data as any[];
      },
    });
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

  onSubmit() {
    if (!this.model.line) {
      alert('All Fields are Required');
    } else {
      if (this.model.mid === undefined) {
        this.foundservice.AddMetro(this.model).subscribe({
          next: (data) => {
            this.toastr.success({
              detail: 'Success',
              summary: 'Added Successfully',
              position: 'tr',
              duration: 1000,
            });
            this.model.line = '';
            this.model.type = '';
            this.foundservice.GetMetro().subscribe({
              next: (data) => {
                this.nlst = data as any[];
              },
            });
          },
        });
      } else {
        this.foundservice.Updatemetro(this.model).subscribe({
          next: (data) => {
            this.toastr.success({
              detail: 'Update',
              summary: 'Updated Successfully',
              position: 'tr',
              duration: 1000,
            });
            this.model.line = '';
            this.model.station = '';
            this.model.type = '';
            this.foundservice.GetMetro().subscribe({
              next: (data) => {
                this.nlst = data as any[];
              },
            });
          },
        });
      }
    }
  }

  Update(lst: any) {
    this.model = Object.assign({}, lst);
  }

  Delete(lst: any) {
    debugger;
    const id = lst.mid;
    this.foundservice.DeleteMetro(id).subscribe({
      next: (data) => {
        this.toastr.success({
          detail: 'Delete',
          summary: 'Deleted Successfully',
          position: 'tr',
          duration: 1000,
        });
        this.model.mid = undefined;
        this.model.line = '';
        this.model.station = '';
        this.model.type = '';

        this.foundservice.GetMetro().subscribe({
          next: (data) => {
            this.nlst = data as any[];
          },
        });
      },
    });
  }
}
