import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  @ViewChild('studentForm') studentForm!:NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onsubmit(){
this.studentForm.reset()
  }
  


}
