import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TransacaoService {
  private http = inject(HttpClient);
  private api = 'http://localhost:3000/transactions';

  listar() {
    return this.http.get<any[]>(this.api);
  }

  buscar(id: string) {
    return this.http.get<any>(`${this.api}/${id}`);
  }

  criar(transacao: any) {
    return this.http.post(this.api, transacao);
  }

  atualizar(id: string, transacao: any) {
    return this.http.put(`${this.api}/${id}`, transacao);
  }

  excluir(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
