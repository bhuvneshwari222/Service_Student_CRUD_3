import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/student';
import { StudentService } from '../../services/student.services';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {
  stdArr: Istd[] = []

  constructor(
    private _stdService: StudentService,
    private _matDialog: MatDialog,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
    this._stdService.fetchStdArr()
      .subscribe({
        next: resp => {
          this.stdArr = resp
        }
      })
  }

  trackByID(index: number, std: Istd) {
    return std.stdID;
  }

  onRemove(removeID: string) {
    let config = new MatDialogConfig();
    config.data = `Are you sure you want to remove this student with id ${removeID}`;
    config.disableClose = true;
    config.width = '400px';
    let dialogRef = this._matDialog.open(GetConfirmComponent, config);
    dialogRef.afterClosed()
      .subscribe({
        next: resp => {
          if (resp) {
            this._stdService.removeStd(removeID)
              .subscribe({
                next: resp => {
                  this._snackBar.openSnackBar(resp.msg);
                }
              })
          }
        }
      })
  }

  onEdit(std: Istd){
    this._stdService.editStudentSub$.next(std);
  }

}
