import { Component, OnInit } from '@angular/core';
import { TransacaoService } from '../../servicos/transacao';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  totalEntradas = 0;
  totalSaidas = 0;
  saldo = 0;

  constructor(private service: TransacaoService) {}

  ngOnInit(): void {
    this.service.listar().subscribe(transacoes => {
      this.totalEntradas = transacoes
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

      this.totalSaidas = transacoes
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

      this.saldo = this.totalEntradas - this.totalSaidas;
    });
  }
}
