import { Service } from '@angular/core';
import { Prodotto } from '../prodotto';

@Service()
export class CartService {
  prodotti: Prodotto[] = [];

  aggiungi(p: Prodotto) { this.prodotti.push(p); }
  get totale() {
    return this.prodotti.reduce((s, p) => s + p.prezzo_ivato, 0);
  }
  svuota() { this.prodotti = []; }
}
