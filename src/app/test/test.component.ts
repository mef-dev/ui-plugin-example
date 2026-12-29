import { AsyncPipe } from '@angular/common';
import { Component, inject, InjectionToken } from '@angular/core';
import type { Observable } from 'rxjs';

export const LOCAL_PROFILE_STATUS = new InjectionToken<Observable<string>>('Local profile status');

@Component({
  selector: 'app-test',
  imports: [AsyncPipe],
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.scss']
})
export class TestComponent {
  readonly status = inject(LOCAL_PROFILE_STATUS, { optional: true });
}
