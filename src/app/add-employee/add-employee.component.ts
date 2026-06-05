import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.scss'
})
export class AddEmployeeComponent {
  public addEmployeeForm:FormGroup= new FormGroup({});
  
  constructor() { 

    this.AddEmployee();
  }
  ngOnInit(): void {
         

  }
 
  AddEmployee(){
   this.addEmployeeForm = new FormGroup({
      id:new FormControl(),
      name:new FormControl(),
      position:new FormControl()
   });

  }

  submit(){
    console.log(this.addEmployeeForm.value);
  }
}
