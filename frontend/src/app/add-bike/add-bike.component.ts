import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Ebike } from '../models/ebike.model';
import { EbikeService } from '../services/ebike.service';
// import { MOCK_EBIKES } from '../mock-ebikes';

@Component({
  selector: 'app-add-bike',
  templateUrl: './add-bike.component.html',
  styleUrls: ['./add-bike.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ]
})
export class AddBikeComponent implements OnInit {
  bikeForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar,
    private ebikeService: EbikeService
  ) {}

  ngOnInit(): void {
    this.bikeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: ['', [Validators.required, Validators.min(500)]],
      charge: ['', [Validators.required, Validators.min(1)]],
      power: ['', [Validators.required, Validators.max(250), Validators.min(1)]],
      url: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.bikeForm.valid) {
      const newBike: Ebike = {
        id: 0,
        name: this.bikeForm.value.name,
        description: this.bikeForm.value.description,
        price: this.bikeForm.value.price,
        charge: this.bikeForm.value.charge,
        power: this.bikeForm.value.power,
        url: this.bikeForm.value.url
      };

      this.ebikeService.create(newBike).subscribe({
        next: (createdBike) => {
          console.log('New bike added:', createdBike);

          this.snackBar.open('Bike added successfully!', 'Close', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error adding bike:', error);
          this.snackBar.open('Error adding bike', 'Close', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });
        }
      });

      // LEGACY: Old approach using mock data array
      // MOCK_EBIKES.push(newBike);
      // console.log('New bike added:', newBike);
      // this.snackBar.open('Bike added successfully!', 'Close', {
      //   duration: 3000,
      //   horizontalPosition: 'center',
      //   verticalPosition: 'top'
      // });
      // this.router.navigate(['/']);
    } else {
      this.snackBar.open('Please fix the errors in the form', 'Close', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  getErrorMessage(field: string): string {
    const control = this.bikeForm.get(field);
    if (!control) return '';

    if (control.hasError('required')) {
      return 'This field is required';
    }
    if (control.hasError('min')) {
      const minValue = control.errors?.['min']?.min;
      if (field === 'price') {
        return `Price must be at least €${minValue}`;
      }
      return `Minimum value is ${minValue}`;
    }
    if (control.hasError('max')) {
      const maxValue = control.errors?.['max']?.max;
      return `Maximum allowed is ${maxValue}W`;
    }
    if (control.hasError('minlength')) {
      const minLength = control.errors?.['minlength']?.requiredLength;
      return `Minimum length is ${minLength} characters`;
    }
    return '';
  }
}
