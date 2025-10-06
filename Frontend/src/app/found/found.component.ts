import { Component } from '@angular/core';

@Component({
  selector: 'app-found',
  templateUrl: './found.component.html',
  styleUrls: ['./found.component.css']
})
export class FoundComponent {

  
  path=''

ngOnInit(){
const url = window.location.pathname
this.path = url.split('/')[1]
}


}
