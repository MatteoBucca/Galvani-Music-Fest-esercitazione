import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-piede-pagina',
  styleUrl: './piede-pagina.css',
  templateUrl: './piede-pagina.html',
})
export class PiedePagina {
  luogo: string;
  sponsor: string[];
  constructor(){
    this.luogo = 'Cortile della scuola';
    this.sponsor = ['Pizzeria da Gino', 'Cartoleria Galvani', 'Bar Ricreazione'];
  }
}
