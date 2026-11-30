import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaProdotti } from './pages/lista-prodotti/lista-prodotti';


@Component({
  imports: [RouterOutlet, ListaProdotti],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
  
  }

