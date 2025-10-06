import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-enquiry',
  templateUrl: './enquiry.component.html',
  styleUrls: ['./enquiry.component.css']
})
export class EnquiryComponent {
  constructor(private foundservice:LostandfoundService, private router:Router,private toastr: NgToastService){}

  model:any={};
  current=1
  errormessage:string=""
  selectedOption: any;
  isclick=false
  station:any=[]
  Rlst:any=[]
  codes:any=""
  name:string=''
country:string=''
color:string=''
  brand:string=''
  other:string=''
passportno:string=''
  ngOnInit(): void {
 

  }
 
  showPerishableMessage: boolean = false;
  showNonPerishableMessage: boolean = false;

  showNonsmartcardleMessage: boolean = false;


  selectedname:string=""

  parishables:string=""
  selectitems:string=""


  laptopselect(e:any)
  {
    debugger
    this.selectitems=this.color+'-'+this.brand+'-'+this.other;
  }








parishabale:any=[
  {id:"1", name:"--Select--"},
  {id:"2", name:"Packaged Foods"},
  {id:"3", name:"Fruits"},
  {id:"4", name:"Soft Drinks"},
  {id:"5", name:"Tiff-in Boxes"},  
  {id:"6", name:"Vegetables"},
  {id:"7", name:"Water Bottles"},
  {id:"8", name:"Others"}
]


  

  parishabaleselect(e:any)
  {
    debugger
    const id=e.target.value;
    console.log(id);
    this.parishables=id;
    const parishablelist=this.parishabale.find((pr:any)=>pr.id===id)
    this.selectitems=parishablelist.name;
   
  }
  passportselect(e:any)
  {
    this.selectitems=this.country+'-'+this.name+'-'+this.passportno;
  }

  onSubmit()
  {
    debugger
    const url = window.location.pathname
   const item= this.model.item = this.selectitems;
   const date=this.model.date
   const refcode=this.model.refcode
   this.router.navigate([url.split('/')[1] + '/search'])
   sessionStorage.setItem("item",item)
   sessionStorage.setItem("date",date)
   sessionStorage.setItem("refcode",refcode)

  }

}
