import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';

@Component({
  selector: 'app-ptfilter',
  imports: [],
  templateUrl: './ptfilter.html',
  styleUrl: './ptfilter.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PTFilter {
  @Input() activeFilter: { type: string; value: string } | null = null;
  @Output() filterToggle = new EventEmitter<{ type: string; value: string }>();

  protected onElectronegativityClick(): void {
    this.filterToggle.emit({ type: 'electronegativity', value: 'active' });
  }

  protected getElectronegativityClasses(): string {
    const isActive = this.activeFilter?.type === 'electronegativity';
    const hasActiveFilter = this.activeFilter !== null;
    const baseClasses =
      'w-full block text-center text-white font-bold text-shadow-md text-sm sm:text-base px-2 py-2 rounded-md transition-all duration-300 cursor-pointer';

    if (isActive) {
      // Botão ativado: mantém o estilo atual com gradiente
      return baseClasses;
    } else if (hasActiveFilter) {
      // Botão desativado: sem fundo sólido, usa ring para destaque e gradiente com opacidade
      return (
        baseClasses +
        ' opacity-60 ring-2 scale-95 hover:opacity-90 hover:scale-100 ring-sky-400/70 bg-gradient-to-br from-sky-500/20 via-sky-700/20 to-sky-900/20'
      );
    }

    return baseClasses;
  }
}
