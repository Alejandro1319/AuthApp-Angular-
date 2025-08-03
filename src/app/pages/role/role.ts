import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Roles } from '../../services/roles';
import { Auth } from '../../services/auth';
import { HttpErrorResponse } from '@angular/common/http';
import { RoleForm } from '../../components/role-form/role-form';
import { RoleCreateRequest } from '../../interfaces/role-create-request';
import { RoleList } from '../../components/role-list/role-list';

@Component({
  selector: 'app-role',
  imports: [RoleForm, MatSelectModule,MatInputModule, RoleList, AsyncPipe, MatSnackBarModule],
  templateUrl: './role.html',
  styleUrl: './role.css'
})
export class Role {
rolesService = inject(Roles);
  authService = inject(Auth);
  errorMessage = '';
  role: RoleCreateRequest = {} as RoleCreateRequest;
  role$ = this.rolesService.getRoles();
  users$ = this.authService.getAll();
  snackBar = inject(MatSnackBar);
  selectedUser: string = '';
  selectedRole: string = '';

  createRole(role: RoleCreateRequest) {
    this.rolesService.createRole(role).subscribe({
      next: (response: { message: string }) => {
        this.role$ = this.rolesService.getRoles();
        this.snackBar.open("Role Created Successfuly", 'Ok', {
          duration: 4000,
        });
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = error.error;
      }
    },
    );
  }

  deleteRole(id: string) {
    this.rolesService.delete(id).subscribe({
      next: (response) => {
        this.role$ = this.rolesService.getRoles();
        this.snackBar.open("Role deleted successfuly", 'Close', {
          duration: 5000,
        });
      },
      error: (error: HttpErrorResponse) => {
        this.snackBar.open(error.message, 'Close', {
          duration: 3000,
        });
      }
    });
  }


  assignRole(){
    this.rolesService.assignRole(this.selectedUser, this.selectedRole).subscribe({
      next: (response) => {
        this.role$ = this.rolesService.getRoles();
        this.snackBar.open("Role assigned successfuly", 'Close', {
          duration: 5000,
        });
      },
      error: (error: HttpErrorResponse) => {
        this.snackBar.open(error.message, 'Close', {
          duration: 3000,
        });
      }
    });
  }

}