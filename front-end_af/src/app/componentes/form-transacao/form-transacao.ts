import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransacaoService } from '../../servicos/transacao';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-transacao',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './form-transacao.html',
  styleUrl: './form-transacao.css'
})
export class FormTransacao implements OnInit {

  service = inject(TransacaoService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  // se id === null => modo criação, se tiver string => modo edição
  id: string | null = null;

  transacao: any = {
    title: '',
    amount: 0,
    type: 'income',
    category: '',
    date: ''    // string no formato YYYY-MM-DD
  };

  ngOnInit(): void {
    // pegar id da rota, se existir
    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {
      // buscar a transação e popular o formulário
      this.service.buscar(this.id).subscribe((data: any) => {
        // adaptar formato de data se necessário
        // se data.date for Date ou ISO, ajustar para yyyy-mm-dd
        const d = data.date ? new Date(data.date) : null;
        this.transacao = {
          title: data.title ?? '',
          amount: data.amount ?? 0,
          type: data.type ?? 'income',
          category: data.category ?? '',
          date: d ? d.toISOString().slice(0, 10) : (data.date ?? '')
        };
      });
    }
  }

  salvar() {
    if (this.id) {
      // editar
      this.service.atualizar(this.id, this.transacao).subscribe(() => {
        alert('Transação atualizada!');
        this.router.navigate(['/transacoes']);
      });
    } else {
      // criar
      this.service.criar(this.transacao).subscribe(() => {
        alert('Transação criada!');
        this.router.navigate(['/transacoes']);
      });
    }
  }
}
