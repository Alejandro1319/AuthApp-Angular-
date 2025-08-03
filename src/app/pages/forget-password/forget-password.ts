import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Auth } from '../../services/auth';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-forget-password',
  imports: [FormsModule, MatIconModule, MatSnackBarModule],
  templateUrl: './forget-password.html',
  styleUrl: './forget-password.css'
})
export class ForgetPassword {
email!: string;
  authService = inject(Auth);
  matSnackbar = inject(MatSnackBar);
  showEmailSent = false;
  isSubmitting = false;

  forgetPassword() {
  console.log('[forgetPassword] Enviando email a:', this.email);
  this.isSubmitting = true;

  this.authService.forgotPassword(this.email).subscribe({
    next: (response) => {
      console.log('[forgetPassword] Respuesta recibida:', response);

      if (response.isSuccess) {
        console.log('[forgetPassword] Éxito: Email enviado');
        this.matSnackbar.open(response.message, 'Close', { duration: 5000 });
        this.showEmailSent = true;
      } else {
        console.log('[forgetPassword] Fallo del backend:', response.message);
        this.matSnackbar.open(response.message, 'Close', { duration: 5000 });
      }
    },
    error: (error: HttpErrorResponse) => {
      console.error('[forgetPassword] Error HTTP:', error);
      this.matSnackbar.open(error.message, 'Close', { duration: 5000 });
    },
    complete: () => {
      console.log('[forgetPassword] Proceso completado');
      this.isSubmitting = false;
    }
  });
}

}