import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: any;

  constructor(private builder: FormBuilder) {}

  ngOnInit() {
    this.loginForm = this.builder.group({
      username: [''],
      password: ['']
    });
  }

  login() {
    if(this.loginForm.value.username == 'joe' && 
      this.loginForm.value.password == 'titok'

    ) {
      console.log('Ok')
    } else {
      console.log('Nem jó!')
    }
  }
}
