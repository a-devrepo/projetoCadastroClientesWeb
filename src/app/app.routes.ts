import { Routes } from '@angular/router';
import { CadastroClientes } from './components/pages/cadastro-clientes/cadastro-clientes';
import { ConsultaClientes } from './components/pages/consulta-clientes/consulta-clientes';
import { EdicaoClientes } from './components/pages/edicao-clientes/edicao-clientes';

export const routes: Routes = [
    {
        path: 'edicao-clientes', component: EdicaoClientes
    },
    {
        path: 'cadastro-clientes', component: CadastroClientes
    },
    {
        path: 'consulta-clientes', component: ConsultaClientes
    },
    {
        path: '', pathMatch: 'full', component: ConsultaClientes
    }
];
