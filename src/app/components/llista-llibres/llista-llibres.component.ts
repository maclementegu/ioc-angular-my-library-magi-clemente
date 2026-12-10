import { ScrollingModule } from '@angular/cdk/scrolling';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Llibre } from '../../models/llibre.model';
import { TargetaLlibreComponent } from '../targeta-llibre/targeta-llibre.component';

@Component({
  selector: 'app-llista-llibres',
  imports: [TargetaLlibreComponent, ScrollingModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './llista-llibres.component.html',
  styleUrl: './llista-llibres.component.scss',
})
export class LlistaLlibresComponent {
  @Input({ required: true }) llibres!: Llibre[];
  @Input() llibreSeleccionatId: string | null = null;
  @Output() selecciona = new EventEmitter<Llibre>();

  seguiment(_index: number, llibre: Llibre): string {
    return llibre.id;
  }

  onSelecciona(llibre: Llibre): void {
    this.selecciona.emit(llibre);
  }
}