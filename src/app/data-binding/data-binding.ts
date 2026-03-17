import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {

  estilizarTitulo = false;  

  //botaoClass = 'botão vermelho';
  //ou
  //botaoClass = ['botao', 'verde'];
  //ou
  botaoClass = {botao: true, verde: true}

  message = 'Meu primeiro Data Binding';

  imagePath = 'assets/@larissa.webp';

  imageWidth = 100;

  isDisabled = true;

  ariaLabel = 'Fechar';

  nomeCliente = '';

 // botaoFechar = `
  
  // border: 1px solid;
  // border-radius: 45px;
  // padding: 5px;
  // width: 30px;
  // heigth: 30px;
  // display: flex;
  // justify-content: center;
  // align-items: center
  // `;

  botaoFechar = {
    border: '1px solid',
    'border-radius': '45px',
    padding: '5px',
    width: '30px',
    height: '30px',
    display: 'flex',
    'justify-content': 'center',
    'align-items': 'center'  
        
  }

  enableCloseButton() {
    this.isDisabled = !this.isDisabled;
  }

  aplicarEstiloTitulo() {
    this.estilizarTitulo = !this.estilizarTitulo;

    this.botaoClass = {
      botao: true,
      verde: !this.botaoClass.verde
    };

    this.imageWidth += 10;
  }
}
