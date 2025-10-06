import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { HttpClientModule } from '@angular/common/http';
import { from, Observable } from 'rxjs';

const baseurl = 'http://localhost:8080';

@Injectable({
  providedIn: 'root'
})
export class LostandfoundService {

  constructor(private http:HttpClient) { }

  LoginVerify(data: any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/LoginVerify', data,{responseType:'text'});
  }
  AddMetro(data: any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddMetroLine', data,{responseType:'text'});
  }
  PostComplaint(data: any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/PostComplaint', data,{responseType:'text'});
  }
  getAllComplaints(): Observable<any> {
    debugger;
    return this.http.get(baseurl + '/GetComplaints');
  }
  UpdateComplaint(id:any,data:any): Observable<any> {
    debugger;
    return this.http.put(baseurl + `/UpdateComplaint/${id}`,data,{responseType:'text'})
  }
  GetMetro(): Observable<any> {
    debugger;
    return this.http.get(baseurl + '/GetMetro');
  }
  AddStation(data: any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddStation', data,{responseType:'text'});
  }

  Getstation(): Observable<any> {
    debugger;
    return this.http.get(baseurl + '/Getstation');
  }
  getStation(): Observable<any> {
    debugger;
    return this.http.get(baseurl + '/getStation');
  }
  getAllStations(): Observable<any> {
    debugger;
    return this.http.get(baseurl + '/getAllStations');
  }
  GetstationBymid(id:any):Observable<any>{
    debugger
    return this.http.get(baseurl+`/Getstation/${id}`)
  }
  AddMaster(data: any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddMaster', data,{responseType:'text'});
  }
  GetStationId(id:any): Observable<any> {
    debugger;
    return this.http.get(baseurl + `/GetStationId/${id}`)
  }
  GetMasterbyid(id:any):Observable<any>{
    debugger
    return this.http.get(baseurl+`/GetMaster/${id}`)
  }
  Getstationid(id:any): Observable<any> {
    debugger;
    return this.http.get(baseurl + `/Getstationid/${id}`)
  }
  AddRegistration(data: any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddRegistration', data,{responseType:'text'});
  }
  GetRegistration(id:any): Observable<any> {
    debugger;
    return this.http.get(baseurl + `/GetRegistration/${id}`)
  }
  UpdateRegbyId(regid:any,data:any): Observable<any> {
    debugger;
    return this.http.put(baseurl + `/UpdateRegbyId/${regid}`,data,{responseType:'text'})
  }
  GetMetroType(): Observable<any> {
    debugger;
    return this.http.get(baseurl + '/GetMetroType');
  }
  GetType(type:any): Observable<any> {
    debugger;
    return this.http.get(baseurl + `/GetType/${type}`)
  }
  // GetFound(item:any,date:any,refcode:any): Observable<any> {
  //   debugger;
  //   return this.http.get(baseurl + `/GetFound/${item ? item:"0"}/${date? date:0}/${refcode ? refcode:0}`)
  // }
  GetFound(item: any, date: any, refcode: any): Observable<any> {
    debugger;
    const itemValue = item ? item : 0;
    return this.http.get(baseurl + `/GetFound/${itemValue}/${date ? date : 0}/${refcode ? refcode : 0}`);
  }
  
  GetAllRegister(): Observable<any> {
    debugger;
    return this.http.get(baseurl + '/GetAllReg');
  }
  Updatelocation(regid:any,data:any): Observable<any> {
    debugger;
    return this.http.put(baseurl + `/Updatereg/${regid}`,data,{responseType:'text'})
  }
  Updatestatus(data:any): Observable<any> {
    debugger;
    return this.http.put(baseurl + '/Updatestatus',data,{responseType:'text'})
  }
  AddTeam(data:any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddTeam',data,{responseType:'text'})
  }
  AddDocument(data:any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddDocument',data,{responseType:'text'})
  }
  Getdocument(refcode: any): Observable<any> {
    debugger;
    return this.http.get(baseurl + `/Getdocument/${refcode}`);
  }
  GetRegbyRefcode(refcode: any): Observable<any> {
    debugger;
    return this.http.get(baseurl + `/GetRegbyRefcode/${refcode}`);
  }

  GetTeam(id: any): Observable<any> {
    debugger;
    return this.http.get(baseurl + `/GetTeam/${id}`);
  }

  GetMatserbyids(id: any): Observable<any> {
    debugger;
    return this.http.get(baseurl + `/GetMatserbyID/${id}`);
  }
  Updatemetro(data:any): Observable<any> {
    debugger;
    return this.http.put(baseurl + '/Updatemetro',data,{responseType:'text'})
  }
  UpdateStation(data:any): Observable<any> {
    debugger;
    return this.http.put(baseurl + '/UpdateStation',data,{responseType:'text'})
  }

  GetMasters(): Observable<any> {
    debugger;
    return this.http.get(baseurl + '/GetMasters');
  }

  Editmaster(data:any): Observable<any> {
    debugger;
    return this.http.put(baseurl + '/editmaster',data,{responseType:'text'})
  }

  GetTeamAll(): Observable<any> {
    debugger;
    return this.http.get(baseurl + '/GetTeamAll');
  }

  UpdateTeam(data:any): Observable<any> {
    debugger;
    return this.http.put(baseurl + '/UpdateTeam',data,{responseType:'text'})
  }
  DeleteMetro(id:any): Observable<any> {
    return this.http.delete(baseurl + `/DeleteMetro/${id}`, { responseType: 'text'});
  }
  DeleteStation(id:any): Observable<any> {
    return this.http.delete(baseurl + `/DeleteStation/${id}`, { responseType: 'text'});
  }
  DeleteMaster(id:any): Observable<any> {
    return this.http.delete(baseurl + `/DeleteMaster/${id}`, { responseType: 'text'});
  }
  DeleteTeam(id:any): Observable<any> {
    return this.http.delete(baseurl + `/DeleteTeam/${id}`, { responseType: 'text'});
  }

  GetRegistrationbysid(sid:any): Observable<any> {
    return this.http.get(baseurl + `/GetRegistrationbysid/${sid}`);
  }

  AddPropertyRecieved(data:any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddPropertyRecieved',data,{responseType:'text'})
  }

  AddStationRecv(data:any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddStationRecv',data,{responseType:'text'})
  }
  AddCustomerRecv(data:any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddCustomerRecv',data,{responseType:'text'})
  }

  AllRegstration():Observable<any>{
    debugger
    return this.http.get(baseurl+'/AllRegstration');
  }

  AddFeedback(data:any): Observable<any> {
    debugger;
    return this.http.post(baseurl + '/AddFeedback',data,{responseType:'text'})
  }
  GetFeedback():Observable<any>{
    return this.http.get(baseurl+'/GetFeedback');
  }

  UserRegistration(data:any): Observable<any> {
    return this.http.post(baseurl + '/UserRegistration',data,{responseType:'text'})
  }

  GetUser():Observable<any>{
    return this.http.get(baseurl+'/GetUser');
  }
}
