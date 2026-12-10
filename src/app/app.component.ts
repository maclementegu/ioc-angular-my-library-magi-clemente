import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FilAriadnaComponent } from './components/fil-ariadna/fil-ariadna.component';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FilAriadnaComponent],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  public nomAplicacio = 'MyLibrary';
}
