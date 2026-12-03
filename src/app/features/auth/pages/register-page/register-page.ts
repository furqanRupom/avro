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
      // Name
      required(schema.name, { message: 'Name is required' });
      minLength(schema.name, 2, { message: 'Name must be at least 2 characters' });

      // Email
      required(schema.email, { message: 'Email is required' });
      email(schema.email, { message: 'Enter a valid email address' });

      // Password
      required(schema.password, { message: 'Password is required' });
      minLength(schema.password, 8, { message: 'Password must be at least 8 characters' });

      // Confirm Password
      required(schema.confirmPassword, {
        message: 'Please confirm your password',
      });

      validateTree(schema, (ctx) => {
        const { password, confirmPassword } = ctx.value();

        if (password && confirmPassword && password !== confirmPassword) {
          return {
            kind: 'PasswordMismatch',
            message: 'Passwords do not match',
            fieldTree: ctx.fieldTreeOf(schema.confirmPassword),
          };
        }

        return null;
      });

      // Phone
      required(schema.phone, { message: 'Phone number is required' });
      minLength(schema.phone, 10, {
        message: 'Phone number must be at least 10 digits',
      });

      // Address
      required(schema.address.division, {
        message: 'Division is required',
      });

      required(schema.address.district, {
        message: 'District is required',
      });

      required(schema.address.area, {
        message: 'Area is required',
      });

      required(schema.address.postalCode, {
        message: 'Postal code is required',
      });
    }
  );}
