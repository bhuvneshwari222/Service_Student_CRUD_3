import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from '../../models/student';
import { StudentService } from '../../services/student.services';
import { SnackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit {
  isineditmode: boolean = false;
  @ViewChild('stdform') stdform !: NgForm
  editObj !: Istd;

  constructor(
    private _stdService: StudentService,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
    this.patchEditStdObj()
  }

  patchEditStdObj() {
    this._stdService.editStudentSub$.subscribe({
      next: resp => {
        this.stdform.form.patchValue(resp);
        this.isineditmode = true;
        this.editObj = resp;
      }
    })
  }

  onSubmit() {
    if (this.stdform.valid) {
      let newSTD: Istd = { ...this.stdform.form.value, stdID: Date.now().toString() }
      this._stdService.addStudent(newSTD)
        .subscribe({
          next: resp => {
            this._snackBar.openSnackBar(resp.msg);
            this.stdform.resetForm();
          },
          error: err => {
            this._snackBar.openSnackBar(err.msg);
          }
        })
    }
  }

  onUpdate() {
    if (this.stdform.valid) {
      let updatedStd: Istd = { ...this.stdform.value, stdID: this.editObj.stdID }
      this._stdService.updateStd(updatedStd)
        .subscribe({
          next: resp => {
            this._snackBar.openSnackBar(resp.msg);
            this.isineditmode = false;
            this.stdform.resetForm();
          },
          error: err => {
            this._snackBar.openSnackBar(err.msg);
          }
        })
    }
  }
}
