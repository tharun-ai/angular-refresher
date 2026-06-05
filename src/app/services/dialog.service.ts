import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

@Injectable({
  providedIn: 'root'
})
export class DialogService {


  
  constructor(private dialog: MatDialog) {}

  open(component: any, config?: any) {
    return this.dialog.open(component, config);
  }
}
