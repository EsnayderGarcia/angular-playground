import { Component, viewChild, ViewContainerRef, WritableSignal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { Observable, Subject } from 'rxjs';
import { AsyncPipe, NgIf } from "@angular/common";
import { ComponenteDinamico1Component } from '../components/componente-dinamico-1/componente-dinamico-1.component';
import { ComponenteDinamico2Component } from '../components/componente-dinamico-2/componente-dinamico-2.component';

@Component({
  selector: 'app-componente-dinamico',
  standalone: true,
  imports: [MatButtonModule, NgIf, AsyncPipe],
  templateUrl: './componente-dinamico.component.html',
  styleUrl: './componente-dinamico.component.scss'
})
export class ComponenteDinamicoComponent {
  private readonly container = viewChild('container', { read: ViewContainerRef });

  private readonly componentes = {
    componente1: ComponenteDinamico1Component,
    componente2: ComponenteDinamico2Component
  };

  protected resultadoComponente1$!: Subject<number>;

  criarComponente1() {
    this.container()?.clear();
    const instancia = this.container()?.createComponent(this.componentes.componente1);

    this.resultadoComponente1$ = instancia?.instance.count$ as Subject<number>;
  }

  protected readonly criarComponente2 = () => {
    this.container()?.clear();
    this.container()?.createComponent(this.componentes.componente2);
  }
}
