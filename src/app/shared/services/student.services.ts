import { Injectable } from "@angular/core";
import { Istd, IstdResp } from "../models/student";
import { Observable, of, Subject } from "rxjs";


@Injectable({
    providedIn: 'root'
})
export class StudentService {
    stdArr3: Istd[] = [
        {
            stdID: "S301",
            fname: "Neha",
            lname: "Shinde",
            email: "neha@gmail.com",
            contact: "9876543230",
            isActive: true
        },
        {
            stdID: "S302",
            fname: "Om",
            lname: "Chavan",
            email: "om@gmail.com",
            contact: "9876543231",
            isActive: true
        },
        {
            stdID: "S303",
            fname: "Priya",
            lname: "Kale",
            email: "priya@gmail.com",
            contact: "9876543232",
            isActive: false
        },
        {
            stdID: "S304",
            fname: "Sahil",
            lname: "Raut",
            email: "sahil@gmail.com",
            contact: "9876543233",
            isActive: true
        },
        {
            stdID: "S305",
            fname: "Tanvi",
            lname: "Bhosale",
            email: "tanvi@gmail.com",
            contact: "9876543234",
            isActive: false
        }
    ];

    editStudentSub$ : Subject<Istd> = new Subject<Istd>();

    fetchStdArr(): Observable<Istd[]> {
        return of(this.stdArr3);
    }

    addStudent(newStd: Istd):Observable<IstdResp<Istd>>{
        this.stdArr3.push(newStd);
        return of({
            msg: `The new student ${newStd.fname} ${newStd.lname} is added successfully!!!`,
            data: newStd
        })
    }

    removeStd(removeID: string): Observable<IstdResp<string>>{
        let getIndex = this.stdArr3.findIndex(s => s.stdID === removeID)
        let removedStd = this.stdArr3.splice(getIndex,1);
        return of({
            msg: `The studemt ${removedStd[0].fname} ${removedStd[0].lname} is removed successfully!!!`,
            data: removeID
        })
    }

    updateStd(updatedStd: Istd): Observable<IstdResp<Istd>>{
        let getIndex = this.stdArr3.findIndex(s => s.stdID === updatedStd.stdID);
        this.stdArr3[getIndex] = updatedStd
        return of({
            msg: `The student ${updatedStd.fname} is updated successfully!!!`,
            data: updatedStd
        })
    }

}