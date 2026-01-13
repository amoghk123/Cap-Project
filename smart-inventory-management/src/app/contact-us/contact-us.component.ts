import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent {
  formData = {
    name: '',
    email: '',
    message: ''
  };
  formSubmitted = false;

  submitForm() {
    this.formSubmitted = true;
    if (this.isValidForm()) {
      // Process form submission logic here (e.g., send data to backend)
      console.log('Form submitted successfully:', this.formData);
      // Optionally reset form after submission
      this.resetForm();
    }
  }

  isValidForm() {
    return this.formData.name && this.formData.email && this.formData.message;
  }

  resetForm() {
    this.formData = {
      name: '',
      email: '',
      message: ''
    };
    this.formSubmitted = false;
  }
}
