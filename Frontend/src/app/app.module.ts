import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import {NgToastModule} from 'ng-angular-popup';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RegisterComponent } from './register/register.component';
import { EnquiryComponent } from './enquiry/enquiry.component';
import { HandoverComponent } from './handover/handover.component';
import { MetroComponent } from './metro/metro.component';
import { RedComponent } from './red/red.component';
import { AdminComponent } from './admin/admin.component';
import { AddlineComponent } from './addline/addline.component';
import { AddstationComponent } from './addstation/addstation.component';
import { StationmasterComponent } from './stationmaster/stationmaster.component';
import { NgxSearchPipeModule } from 'ngx-search-pipe';
import { RegistrationComponent } from './registration/registration.component';
import { SearchComponent } from './search/search.component';
import { FoundComponent } from './found/found.component';
import { StatusComponent } from './status/status.component';
import { LostComponent } from './lost/lost.component';
import { NgwWowModule } from 'ngx-wow';
import { PropertyteamComponent } from './propertyteam/propertyteam.component';
import { PropertyComponent } from './property/property.component';
import { PropertystatusComponent } from './propertystatus/propertystatus.component';
import { TeamComponent } from './team/team.component';
import { AddteamComponent } from './addteam/addteam.component';
import { CustomerstatusComponent } from './customerstatus/customerstatus.component';
import { CustomersearchComponent } from './customersearch/customersearch.component';
import { CustomerdocumentComponent } from './customerdocument/customerdocument.component';
import { CustomerComponent } from './customer/customer.component';
import { ViewregComponent } from './viewreg/viewreg.component';
import { FeedbackComponent } from './feedback/feedback.component';
import { NavbarComponent } from './navbar/navbar.component';
import { UserregistrationComponent } from './userregistration/userregistration.component';
import { UserdashboardComponent } from './userdashboard/userdashboard.component';
import { StationdashboardComponent } from './stationdashboard/stationdashboard.component';
import { ViewfeedbackComponent } from './viewfeedback/viewfeedback.component';
import { ViewlostitemsComponent } from './viewlostitems/viewlostitems.component';
import { PostcomplaintsComponent } from './postcomplaints/postcomplaints.component';
import { ViewcomplaintsComponent } from './viewcomplaints/viewcomplaints.component';
@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    DashboardComponent,
    RegisterComponent,
    EnquiryComponent,
    HandoverComponent,
    MetroComponent,
    RedComponent,
    AdminComponent,
    AddlineComponent,
    AddstationComponent,
    StationmasterComponent,
    RegistrationComponent,
    SearchComponent,
    FoundComponent,
    StatusComponent,
    LostComponent,
    PropertyteamComponent,
    PropertyComponent,
    PropertystatusComponent,
    TeamComponent,
    AddteamComponent,
    CustomerstatusComponent,
    CustomersearchComponent,
    CustomerdocumentComponent,
    CustomerComponent,
    ViewregComponent,
    FeedbackComponent,
    NavbarComponent,
    UserregistrationComponent,
    UserdashboardComponent,
    StationdashboardComponent,
    ViewfeedbackComponent,
    ViewlostitemsComponent,
    PostcomplaintsComponent,
    ViewcomplaintsComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    NgToastModule,
    NgxSearchPipeModule,
    
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
