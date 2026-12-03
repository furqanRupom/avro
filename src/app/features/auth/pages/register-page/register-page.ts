import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../../../core/services/auth';
import { Router } from '@angular/router';
import { email, form, minLength, required, validateTree } from '@angular/forms/signals';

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
      required(schema.email, { message: "Email is required" });
      email(schema.email, { message: "Enter a valid email" });
        required(schema.password, { message: "Password is required" });
      minLength(schema.password, 8, { message: "Minimum 8 characters" });
      required(schema.confirmPassword, { message: "Please confirm your password" });
      validateTree(schema, (ctx) => {
        const { password, confirmPassword } = ctx.value()
        if (password && confirmPassword && password !== confirmPassword) {
          return {
            kind: "PasswordMissmatch",
            message: "Password do not match!",
            fieldTree:ctx.fieldTreeOf(schema.confirmPassword)
            }
        }
        return null
      })


    }

  )
}
