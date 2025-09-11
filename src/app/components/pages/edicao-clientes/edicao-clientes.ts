import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
  selector: 'app-edicao-clientes',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxMaskDirective
  ],
  templateUrl: './edicao-clientes.html',
  styleUrl: './edicao-clientes.css'
})
export class EdicaoClientes {

  http = inject(HttpClient);
  route = inject(ActivatedRoute);
  router = inject(Router);

  idCliente = signal('');
  enderecoSelecionadoIndex: number | null = null;

  mensagemSucesso = signal('');
  mensagemErro = signal('');

  cliente: any = {
    id: '',
    nome: '',
    email: '',
    cpf: '',
    dataNascimento: '',
    enderecos: []
  };

  form = new FormGroup({
    id: new FormControl(''),
    nome: new FormControl('', [Validators.required, Validators.minLength(8), Validators.maxLength(100)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    cpf: new FormControl({ value: '', disabled: true }, [Validators.required]),
    dataNascimento: new FormControl('', [Validators.required]),
    endereco: new FormGroup({
      logradouro: new FormControl('', [Validators.required]),
      complemento: new FormControl('', [Validators.required]),
      numero: new FormControl('', [Validators.required]),
      bairro: new FormControl('', [Validators.required]),
      cidade: new FormControl('', [Validators.required]),
      uf: new FormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]),
      cep: new FormControl('', [Validators.required])
    })
  });

  ngOnInit() {
    this.idCliente.set(this.route.snapshot.paramMap.get('id') || '');
    this.carregarCliente();
  }

  carregarCliente() {
    this.http.get(`${environment.apiClientes}/${this.idCliente()}`)
      .subscribe({
        next: (response: any) => {
          this.cliente = response;

          this.form.patchValue({
            id: this.cliente.id,
            nome: this.cliente.nome,
            email: this.cliente.email,
            cpf: this.cliente.cpf,
            dataNascimento: this.cliente.dataNascimento
          });
        },
        error: (e) => {
          const mensagem = e.error?.message || 'Erro desconhecido do servidor';
          this.mensagemErro.set(`Erro ao carregar cliente: ${mensagem}`);
        }
      });
  }

  selecionarEndereco(index: number) {
    this.enderecoSelecionadoIndex = index;
    const endereco = this.cliente.enderecos[index];

    this.form.get('endereco')?.patchValue({
      logradouro: endereco.logradouro,
      complemento: endereco.complemento,
      numero: endereco.numero,
      bairro: endereco.bairro,
      cidade: endereco.cidade,
      uf: endereco.uf,
      cep: endereco.cep
    });
  }

  atualizarCliente() {
    if (this.form.invalid || this.enderecoSelecionadoIndex === null) {
      this.mensagemErro.set('Formulário inválido ou nenhum endereço selecionado.');
      return;
    }

    const enderecoSelecionado = this.cliente.enderecos[this.enderecoSelecionadoIndex!];
    const enderecoFormGroup = this.form.get('endereco') as FormGroup;

    const payload = {
      id: this.form.value.id,
      nome: this.form.value.nome,
      email: this.form.value.email,
      cpf: this.form.get('cpf')?.value,
      dataNascimento: this.form.value.dataNascimento,
      endereco: {
        id: this.cliente.enderecos[this.enderecoSelecionadoIndex].id, 
        logradouro: enderecoFormGroup.get('logradouro')?.value,
        complemento: enderecoFormGroup.get('complemento')?.value,
        numero: enderecoFormGroup.get('numero')?.value,
        bairro: enderecoFormGroup.get('bairro')?.value,
        cidade: enderecoFormGroup.get('cidade')?.value,
        uf: enderecoFormGroup.get('uf')?.value,
        cep: enderecoFormGroup.get('cep')?.value
      }
    };

    this.http.put(`${environment.apiClientes}/${this.idCliente()}`, payload)
      .subscribe({
        next: () => {
          this.mensagemSucesso.set('Cliente atualizado com sucesso!');
        },
        error: (e) => {
          const mensagem = e.error?.data.message || 'Erro desconhecido do servidor';
          this.mensagemErro.set(`Erro ao atualizar cliente: ${mensagem}`);
        }
      });
  }
}
