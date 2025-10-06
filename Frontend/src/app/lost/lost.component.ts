import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lost',
  templateUrl: './lost.component.html',
  styleUrls: ['./lost.component.css'],
})
export class LostComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}

  Rlst: any = [];
  model: any = {};

  staffid: number = 0;
  staffname: string = '';

  centralStorageChecked: string = 'Central Storage';
  pendingChecked: String = 'Pending';

  cname = 'Central Storage';
  id: string = '';

  ngOnInit(): void {
    this.getStatus();
  }

  openModal(index: number, list: any) {
    this.selectedRowIndex = index;
    this.model.item = list.item; 
    this.model.cname = list.cname;
    console.log(this.centralStorageChecked);
  }

  Update(lst: any, model: any) {
    const status = 'central';

    console.log('Selected Checkbox Count:', this.selectedCheckboxCount);
    console.log('Selected Checkbox Values:', this.selectedRowIndexes);

    this.selectedRowIndexes.forEach((checkbox) => {
      const selectedItem = { ...this.Rlst[checkbox.index] };

      if (checkbox.centralStorageChecked) {
        selectedItem.cname = 'Enroute to Central Storage';
        selectedItem.status = 'recieved';
        selectedItem.recievedby = this.staffid + '-' + this.staffname;
      }

      if (checkbox.pendingChecked) {
        selectedItem.cname = 'Pending';
        selectedItem.status = 'recieved';
        selectedItem.recievedby = this.staffid + '-' + this.staffname;
      }

      this.foundservice
        .Updatelocation(selectedItem.regid, selectedItem)
        .subscribe({
          next: (data) => {
            this.toastr.success({
              detail: 'Success',
              summary: 'Added Successfully',
              position: 'tr',
              duration: 1000,
            });
            this.staffid = 0
            this.staffname = ""
            this.getStatus()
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
    });
  }

  selectedRowIndexes: {
    index: number;
    centralStorageChecked: boolean;
    pendingChecked: boolean;
  }[] = [];

  selectedRowIndex: number | undefined;

  selectRow(index: number) {
    this.selectedRowIndex = index;
  }

  stopPropagation(event: Event) {
    event.stopPropagation();
  }
  selectedCheckboxCount: number = 0;

  toggleCheckbox(index: number, type: string) {
    const existingCheckbox = this.selectedRowIndexes.find(
      (item) => item.index === index
    );

    if (existingCheckbox) {
      if (type === 'centralStorage') {
        existingCheckbox.centralStorageChecked =
          !existingCheckbox.centralStorageChecked;
      } else if (type === 'pending') {
        existingCheckbox.pendingChecked = !existingCheckbox.pendingChecked;
      }
    } else {
      const newCheckbox = {
        index: index,
        centralStorageChecked: type === 'centralStorage',
        pendingChecked: type === 'pending',
      };
      this.selectedRowIndexes.push(newCheckbox);
    }

    this.selectedCheckboxCount = this.selectedRowIndexes.length;
  }

  getStatus() {
    const mastersid = sessionStorage.getItem('mastersid');
    this.foundservice.GetRegistrationbysid(mastersid).subscribe({
      next: (data) => {
        this.Rlst = data as any[];
        this.model.item = data[0].item;
        this.id = data[0].regid;
      },
    });
  }
}
