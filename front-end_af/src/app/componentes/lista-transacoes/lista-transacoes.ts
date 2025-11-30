import { Component, OnInit, inject } from '@angular/core';
import { TransacaoService } from '../../servicos/transacao';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lista-transacoes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-transacoes.html',
  styleUrl: './lista-transacoes.css'
})
export class ListaTransacoes implements OnInit {

  service = inject(TransacaoService);
  router = inject(Router);
  transacoes: any[] = [];

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.listar().subscribe((dados: any[]) => this.transacoes = dados);
  }

  excluir(id: string) {
    if (confirm('Tem certeza que deseja excluir?')) {
      this.service.excluir(id).subscribe(() => this.transacoes = this.transacoes.filter(t => t._id !== id));
    }
  }

  editar(t: any) {
    // navega para /nova-transacao/:id
    this.router.navigate(['/nova-transacao', t._id]);
  }
}
