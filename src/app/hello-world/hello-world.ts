import { Component } from '@angular/core';
import { FilhoA } from "../filho-a/filho-a";
import { FilhoB } from "../filho-b/filho-b";
import { RouterLink, RouterOutlet } from "@angular/router";
import { CommonModule, NgIf } from "@angular/common";

@Component({
  selector: 'app-hello-world',
  imports: [FilhoA, FilhoB, RouterLink, RouterOutlet, CommonModule],
  templateUrl: './hello-world.html',
  styleUrl: './hello-world.css',
})
export class HelloWorld {
  
  textoVaiProFilho: string = '';

  textoVeioDoFilho: string = '';

}
