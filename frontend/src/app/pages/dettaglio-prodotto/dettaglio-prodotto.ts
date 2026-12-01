import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProdottoService } from '../../services/prodotto-service';
import { Prodotto } from '../../prodotto';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart-service';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-dettaglio-prodotto',
  styleUrl: './dettaglio-prodotto.css',
  templateUrl: './dettaglio-prodotto.html',
})
export class DettaglioProdotto implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(ProdottoService);
  cart = inject(CartService);
  prodotto = signal<Prodotto | null>(null);
  errore = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getProdotto(id).subscribe({
      next: p => this.prodotto.set(p),
      error: e => this.errore.set(e.status === 404
                    ? 'Prodotto inesistente' : 'Errore server')
    });
  }
}
