import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment.development';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
  selector: 'app-cadastro-clientes',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxMaskDirective
  ],
  templateUrl: './cadastro-clientes.html',
  styleUrl: './cadastro-clientes.css'
})
export class CadastroClientes {

  http = inject(HttpClient);
  mensagemSucesso = signal('');
  mensagemErro = signal('');

  formCadastro = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(8), Validators.maxLength(100)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    cpf: new FormControl('', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]),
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

  onSubmit() {

    var cliente = this.formCadastro.getRawValue();
    
    this.http.post(environment.apiClientes,cliente)
    .subscribe(
      {
        next:(response) => {
          this.mensagemSucesso.set(`Cliente ${cliente.nome} cadastrado com sucesso`);
          this.formCadastro.reset();
        }
      ,
      error:(e) =>{
        const message = e.error?.data.message || 'Erro desconhecido do servidor';
        this.mensagemErro.set(`Erro: ${message}`);
      }
    }
    )
  }
}
