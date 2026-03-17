import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-filho-a',
  imports: [CommonModule],
  templateUrl: './filho-a.html',
  styleUrl: './filho-a.css',
})
export class FilhoA {

  @Input() texto = '';

  @Output() textoPreenchido = new EventEmitter<string>();

  enviar(value: any) {

    this.textoPreenchido.emit(value);   
  }

}
