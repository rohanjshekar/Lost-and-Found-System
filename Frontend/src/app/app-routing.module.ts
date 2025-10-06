import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddlineComponent } from './addline/addline.component';
import { AddstationComponent } from './addstation/addstation.component';
import { AddteamComponent } from './addteam/addteam.component';
import { AdminComponent } from './admin/admin.component';
import { CustomerComponent } from './customer/customer.component';
import { CustomerdocumentComponent } from './customerdocument/customerdocument.component';
import { CustomersearchComponent } from './customersearch/customersearch.component';
import { CustomerstatusComponent } from './customerstatus/customerstatus.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EnquiryComponent } from './enquiry/enquiry.component';
import { FeedbackComponent } from './feedback/feedback.component';
import { FoundComponent } from './found/found.component';
import { HandoverComponent } from './handover/handover.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { LostComponent } from './lost/lost.component';
import { MetroComponent } from './metro/metro.component';
import { PropertyComponent } from './property/property.component';
import { PropertystatusComponent } from './propertystatus/propertystatus.component';
import { PropertyteamComponent } from './propertyteam/propertyteam.component';
import { RedComponent } from './red/red.component';
import { RegisterComponent } from './register/register.component';
import { RegistrationComponent } from './registration/registration.component';
import { SearchComponent } from './search/search.component';
import { StationmasterComponent } from './stationmaster/stationmaster.component';
import { StatusComponent } from './status/status.component';
import { TeamComponent } from './team/team.component';
import { ViewregComponent } from './viewreg/viewreg.component';
import { UserregistrationComponent } from './userregistration/userregistration.component';
import { UserdashboardComponent } from './userdashboard/userdashboard.component';
import { StationdashboardComponent } from './stationdashboard/stationdashboard.component';
import { ViewfeedbackComponent } from './viewfeedback/viewfeedback.component';
import { ViewlostitemsComponent } from './viewlostitems/viewlostitems.component';
import { PostcomplaintsComponent } from './postcomplaints/postcomplaints.component';
import { ViewcomplaintsComponent } from './viewcomplaints/viewcomplaints.component';

const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:'login',component:LoginComponent},
  {path:'userreg',component:UserregistrationComponent},

 
  {path:'handover',component:HandoverComponent},
 
 
  {path:'admin',component:AdminComponent,
children:[
  {path:'addline',component:AddlineComponent},
  {path:'addstation',component:AddstationComponent},
  {path:'stationmaster',component:StationmasterComponent},
  {path:'addteam',component:AddteamComponent},
  {path:'viewreg',component:ViewregComponent},
  {path:'viewfeedback',component:ViewfeedbackComponent},
  {path:'viewcomplaints',component:ViewcomplaintsComponent}
]
},

{path:'dashboard',component:DashboardComponent,
children:[
  { path : 'sdash' , component  : StationdashboardComponent },
  {path:'register',component:RegisterComponent},
  {path:'metro',component:MetroComponent},
  {path:'red',component:RedComponent},
  {path:'registration',component:RegistrationComponent},
  {path:'found',component:FoundComponent},
  {path:'enquiry',component:EnquiryComponent},
  {path:'search',component:SearchComponent},
  {path:'status',component:StatusComponent},
  {path:'lost',component:LostComponent},
  {path:'customerstatus',component:CustomerstatusComponent},
  {path:'customersearch',component:CustomersearchComponent},
  {path:'customerdocument',component:CustomerdocumentComponent},

]},

{path:'userdashboard',component:UserdashboardComponent,
children:[
  {path:'postcmp',component:PostcomplaintsComponent},
  {path:'viewlost',component:ViewlostitemsComponent},
  {path:'feedback',component:FeedbackComponent},
  {path:'enquiry',component:EnquiryComponent},
  {path:'search',component:SearchComponent},

]},

{path:'team',component:TeamComponent,
children:[
  { path : 'sdash' , component  : StationdashboardComponent },
  {path:'found',component:FoundComponent},
  {path:'enquiry',component:EnquiryComponent},
  {path:'property',component:PropertyComponent},
  {path:'search',component:SearchComponent},
  {path:'propertyteam',component:PropertyteamComponent},
  {path:'customerstatus',component:CustomerstatusComponent},
  {path:'customersearch',component:CustomersearchComponent},
  {path:'customerdocument',component:CustomerdocumentComponent},
]},






{path:'propertystatus',component:PropertystatusComponent},

{path:'team',component:StationdashboardComponent},



{path:'customer',component:CustomerComponent},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
