import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../../../core/services/auth';
import { Router } from '@angular/router';
import { email, form, required } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-register-page',
  styleUrl: './register-page.css',
  templateUrl: './register-page.html',
})
export class RegisterPage {
  private readonly auth = inject(Auth)
  private readonly router = inject(Router)

  protected readonly model = signal({
    name: '',
    email: '',
    password: '',
    confirmPassword:'',
    phone: '',
    address: {
      division: '',
      district: '',
      area: '',
      postalCode: ''
    }
  })

  protected readonly registerForm = form(
    this.model,
    (schema) => {
      required(schema.email, { message: "Email is required" }),
        email(schema.email, { message: "Enter a valid email" }),
        // TODO : we going to work it tomorrow

    }

  )
}
