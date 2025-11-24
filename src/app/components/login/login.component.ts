import { Component } from '@angular/core';
import { FormControl,FormsModule,ReactiveFormsModule,Validators } from '@angular/forms';
import {AngularFireAuth} from "@angular/fire/compat/auth";
import firebase from "firebase/compat/app";
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from "@angular/material/button";
import {MatFormFieldModule} from "@angular/material/form-field";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatCardModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email = new FormControl('',[Validators.required,Validators.email]);
  password = new FormControl('',[Validators.required]);
  constructor(private auth:AngularFireAuth){

  }
  login(){
    if(this.email.value && this.password.value){
      this.auth.createUserWithEmailAndPassword(this.email.value,this.password.value)
    }
  }
  signup(){
    if(this.email.value && this.password.value){
      this.auth.createUserWithEmailAndPassword(this.email.value,this.password.value)
    }
  }
  loginWithGoogle(){
    this.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
  }
  getErrorMessage() {
    if(this.email.hasError('required')){
      return 'You must enter a value';
    }
    return this.email.hasError('email')?'Not a valid email':'';
  }

}
