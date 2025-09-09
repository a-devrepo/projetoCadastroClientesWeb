import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EdicaoClientes } from './edicao-clientes';

describe('EdicaoClientes', () => {
  let component: EdicaoClientes;
  let fixture: ComponentFixture<EdicaoClientes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EdicaoClientes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EdicaoClientes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
