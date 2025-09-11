import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CpfPipe } from '../../shared/pipes/cpf.pipe';


@Component({
  selector: 'app-consulta-clientes',
  imports: [
    CommonModule,
    RouterLink,
    CpfPipe,
  ],
  templateUrl: './consulta-clientes.html',
  styleUrl: './consulta-clientes.css'
})
export class ConsultaClientes {

  http = inject(HttpClient)

  mensagemSucesso = signal('');
  mensagemErro = signal('');

  clientes = signal<any[]>([]); 
  clienteSelecionado:any = null;

  ngOnInit(): void{
    this.http.get(environment.apiClientes)
      .subscribe(
        {
          next: (response) => {
            this.clientes.set(response as any[]);
          },
          error: (e) => {
            const mensagem = e.error?.message || 'Erro desconhecido do servidor';
            this.mensagemErro.set(`Erro ao carregar clientes: ${mensagem}`)
          }
        });
  }

selecionarCliente(cliente: any) {
  this.clienteSelecionado = cliente;
}

confirmarExclusao() {
  if (!this.clienteSelecionado) return;

  this.http.delete(`${environment.apiClientes}/${this.clienteSelecionado.id}`)
    .subscribe({
      next: () => {
        this.mensagemSucesso.set('Cliente excluído com sucesso!');
        this.clientes.update(lista =>
          lista.filter(m => m.id !== this.clienteSelecionado!.id)
        );
      this.clienteSelecionado = null;
    },
    error: (e) => {
      const mensagem = e.error?.data.message || 'Erro desconhecido do servidor';
      this.mensagemErro.set(`Erro ao excluir: ${mensagem}`);
    }
  });
}

}
