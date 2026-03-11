import { Component, output, signal } from '@angular/core';
import { Observable, Subject, Subscriber, Subscription } from 'rxjs';

@Component({
  selector: 'app-componente-dinamico-1',
  standalone: true,
  imports: [],
  styles: `
  h3 {
   color: blue;
  }
 `,
  template: `
    <h3 (click)="incrementar()">Esse é o componete 1</h3>
  `
})
export class ComponenteDinamico1Component {
  count$ = new Subject<number>();
  valorInicial = 1;
  protected incrementar = () => this.count$.next(this.valorInicial++);
}
