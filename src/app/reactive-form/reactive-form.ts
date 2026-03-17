import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormBuilder, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {

  constructor () {

  }

  //Utilizando FormGroup e FormControl
  // profileForm = new FormGroup({
  // name: new FormControl('', Validators.required),
  // cpf: new FormControl('', Validators.required), 
  // address: new FormGroup(
  // {
  // street: new FormControl(''),
  // city: new FormControl(''),
  // state: new FormControl(''),
  // zip: new FormControl('')
  // }
  // )
  // });

  // // //utilizando FormBuilder

  formBuilder = inject(FormBuilder);


  profileForm = this.formBuilder.group({
    name: ['', Validators.required],
    cpf: ['', Validators.required],
    address: this.formBuilder.group({
      street: [''],
      city: [''],
      state: [''],
      zip: ['']
    }),
    nicknames: this.formBuilder.array([this.formBuilder.control('')])  

  });

  get apelidos() {
    return this.profileForm.get('nicknames') as FormArray
  }

  preencherFormulario() {

    this.profileForm.patchValue({
      name: 'Renato',
      cpf: '314233312312',
      address: {
        street: 'R das Cicas',
        city: 'Jundiai',
        state: 'SP',
        zip: '131312312'
      }
    });
  }

  adicionarApelido() {
    this.apelidos.push(this.formBuilder.control(''));
  }

  submitForm() {
    console.warn(this.profileForm.value);
  }

}
