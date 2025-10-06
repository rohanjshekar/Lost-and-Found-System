import { Component } from '@angular/core';

@Component({
  selector: 'app-stationdashboard',
  templateUrl: './stationdashboard.component.html',
  styleUrls: ['./stationdashboard.component.css']
})
export class StationdashboardComponent {

  path=''

ngOnInit(){
const url = window.location.pathname
this.path = url.split('/')[1]
}

}
