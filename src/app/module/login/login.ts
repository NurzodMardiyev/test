import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Password } from 'primeng/password';
import { Message } from 'primeng/message';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import {AuthService} from '../../services/auth/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Button,
    InputText,
    Password,
    Message,
    IconField,
    InputIcon,
  ],
  templateUrl: './login.html',
  styleUrl:    './login.scss'
})
export class Login {

  phone: string = '';
  password: string = '';
  isLoading= false;
  errorMessage= '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.phone.trim()) {
      this.errorMessage = 'Telefon raqamini kiriting';
      return;
    }
    if (!this.password.trim()) {
      this.errorMessage = 'Parolni kiriting';
      return;
    }

    this.isLoading = true;

    this.authService.login({ phone: this.phone, password: this.password }).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err: Error) => {
        this.isLoading = false;
        this.errorMessage = err.message ?? 'Kirish amalga oshmadi';
      }
    });
  }

  onForgotPassword(): void {
    alert('Parolni tiklash uchun administratorga murojaat qiling.');
  }
}
