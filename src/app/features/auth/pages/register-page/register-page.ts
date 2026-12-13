import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../../../core/services/auth';
import { Router, RouterLink } from '@angular/router';
import { email, form,FormField,FormRoot, minLength, required, validateTree } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  imports: [MatFormFieldModule,MatInputModule,MatButtonModule,MatIconModule,MatCardModule,MatProgressSpinnerModule,RouterLink,FormField,FormRoot],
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
      minLength(schema.phone, 10, {
        message: 'Phone number must be at least 10 digits',
      });
    },
    {
      submission: {
        action: async (formRef) => {
          const {confirmPassword,...data} = formRef().value()
          try {
            const register$ = this.auth.register(data)
            await firstValueFrom(register$)
            void this.router.navigate(['/'])
          } catch {
            return {kind:"ServerError",message:"Registration Failed"}
          }
          return null;
        }
      }
    }
  );}
