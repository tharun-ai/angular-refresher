import { Component, OnInit } from '@angular/core';
import { Employee } from '../models/Employee';
import { FormControl, FormGroup } from '@angular/forms';
import { DialogService } from '../services/dialog.service';
import { AddEmployeeComponent } from '../add-employee/add-employee.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-employee-dashboard',
  templateUrl: './employee-dashboard.component.html',
  styleUrl: './employee-dashboard.component.scss'
})
export class EmployeeDashboardComponent  implements OnInit {

  public Employees: Employee[] = [];
  public isAddClicked:boolean = true;
  public displayedColumns: string[] = ['id', 'name', 'position'];
  public addEmployeeForm:FormGroup= new FormGroup({});
  
  constructor(private dialogService: DialogService) { }
  ngOnInit(): void {
    
   
  }
 
  public addEmployee(){
    console.log("button clciked");
    // this.isAddClicked = !this.isAddClicked;
    
     this.dialogService.open(AddEmployeeComponent,{ width: '500px',});
  }
  



}
