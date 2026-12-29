import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'simple-plugin-example',
  imports: [RouterOutlet],
  template: '<router-outlet />',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {}
