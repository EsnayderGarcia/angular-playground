import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IUser } from '../../models/user.model';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <mat-card></mat-card>
 `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCard {
  readonly user = signal<IUser>;
}
