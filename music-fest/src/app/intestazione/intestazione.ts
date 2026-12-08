import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-intestazione',
  styleUrl: './intestazione.css',
  templateUrl: './intestazione.html',
})
export class Intestazione {
  nomeFestival: String;
  edizione: Number;
  constructor(){
    this.nomeFestival = 'Galvani Music Fest';
    this.edizione = 2027;
  }
}
