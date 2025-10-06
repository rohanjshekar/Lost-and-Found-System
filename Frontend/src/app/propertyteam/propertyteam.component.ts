import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-propertyteam',
  templateUrl: './propertyteam.component.html',
  styleUrls: ['./propertyteam.component.css']
})
export class PropertyteamComponent {
  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}

  Rlst: any = [];
  model: any = {};
count:number=0


  centralStorageChecked: string = 'Central Storage';
  pendingChecked: String = 'Pending';

  cname = 'Central Storage';
  id: string = '';
tlist:any=[]
  ngOnInit(): void {
    this.foundservice.GetAllRegister()
    .subscribe({
      next: (data) => {
        this.Rlst = data as any[];

        this.model.item = data[0].item; // Set the first item name by default
        this.id = data[0].regid;
        console.log(this.centralStorageChecked);
      },
    });

    const id = sessionStorage.getItem("UserId");
    this.foundservice.GetTeam(id)
      .subscribe({
        next: (data) => {
          this.staffid = data[0].tid;
          this.staffname=data[0].name
          
        }
      });
     
    
  }

  openModal(index: number, list: any) {
    this.selectedRowIndex = index;
    this.model.item = list.item; // Set the item name in model.item
    this.model.cname = list.cname;
    console.log(this.centralStorageChecked);
  }
staffid:string=''
staffname:string=''
 
  Update(lst: any, model: any) {
    const status='central';
const id=sessionStorage.getItem("UserId")
    console.log('Selected Checkbox Count:', this.selectedCheckboxCount);
    console.log('Selected Checkbox Values:', this.selectedRowIndexes);
  
    this.selectedRowIndexes.forEach((checkbox) => {
      const selectedItem = { ...this.Rlst[checkbox.index] }; // Create a copy of the selected item
  
      if (checkbox.centralStorageChecked) {
        selectedItem.cname = ' Recieved Central Storage';
        selectedItem.status='recievedcs'
        selectedItem.recievedby = this.staffid + '-' + this.staffname;
      }
      
      if (checkbox.pendingChecked) {
        selectedItem.cname = 'Central Storage Pending';
        selectedItem.status='recievedpe'
        selectedItem.recievedby = this.staffid + '-' + this.staffname;
      }
  
      this.foundservice.Updatelocation(selectedItem.regid, selectedItem).subscribe({
        next: (data) => {
        this.getStatus()
        },
      });
    });

  }
  
  
  selectedRowIndexes: { index: number, centralStorageChecked: boolean, pendingChecked: boolean }[] = [];


  selectedRowIndex: number | undefined;

  selectRow(index: number) {
    this.selectedRowIndex = index;
  }

  stopPropagation(event: Event) {
    event.stopPropagation();
  }
  selectedCheckboxCount: number = 0;


  toggleCheckbox(index: number, type: string) {
    const existingCheckbox = this.selectedRowIndexes.find(item => item.index === index);
    
    if (existingCheckbox) {
      if (type === 'centralStorage') {
        existingCheckbox.centralStorageChecked = !existingCheckbox.centralStorageChecked;
      } else if (type === 'pending') {
        existingCheckbox.pendingChecked = !existingCheckbox.pendingChecked;
      }
    } else {
      const newCheckbox = {
        index: index,
        centralStorageChecked: type === 'centralStorage',
        pendingChecked: type === 'pending'
      };
      this.selectedRowIndexes.push(newCheckbox);
    }
  
    this.selectedCheckboxCount = this.selectedRowIndexes.length;
  }
  

  getStatus(){
    this.foundservice.GetAllRegister()
    .subscribe({
      next: (data) => {
        this.Rlst = data as any[];

        this.model.item = data[0].item; // Set the first item name by default
        this.id = data[0].regid;
        console.log(this.centralStorageChecked);
      },
    });

    const id = sessionStorage.getItem("UserId");
    this.foundservice.GetTeam(id)
      .subscribe({
        next: (data) => {
          this.staffid = data[0].tid;
          this.staffname=data[0].name
          
        }
      });
     
  }
}


