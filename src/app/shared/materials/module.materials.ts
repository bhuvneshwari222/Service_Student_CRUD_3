import { NgModule } from "@angular/core";
import { MatCardModule} from "@angular/material/card";
import { MatIconModule} from "@angular/material/icon";
import { MatButtonModule} from "@angular/material/button";
import { MatDialogModule} from "@angular/material/dialog";
import { MatCheckboxModule} from "@angular/material/checkbox";
import { MatSnackBarModule} from "@angular/material/snack-bar";

let matarr = [
    MatCardModule,
    MatButtonModule,
    MatCheckboxModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule
]

@NgModule({
    imports: [...matarr],
    exports: [...matarr]
})
export class MaterialModule{}