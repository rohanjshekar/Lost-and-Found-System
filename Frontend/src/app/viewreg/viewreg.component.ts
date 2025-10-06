import { Component } from '@angular/core';
import { LostandfoundService } from '../lostandfound.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';

@Component({
  selector: 'app-viewreg',
  templateUrl: './viewreg.component.html',
  styleUrls: ['./viewreg.component.css']
})
export class ViewregComponent {

  constructor(
    private foundservice: LostandfoundService,
    private router: Router,
    private toastr: NgToastService
  ) {}

  Rlst: any = [];
  model: any = {};


  ngOnInit(): void {
    this.foundservice.AllRegstration()
    .subscribe({
      next: (data) => {
        this.Rlst = data as any[];

      },
    });
  }
}
