import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-ptelementsgroups',
  imports: [],
  templateUrl: './ptelementsgroups.html',
  styleUrl: './ptelementsgroups.scss',
})
export class PTElementsGroups {
  readonly activeFilter = input<string | null>(null);
  readonly filterToggle = output<string>();

  protected onGroupClick(groupName: string): void {
    this.filterToggle.emit(groupName);
  }

  protected getGroupClasses(groupName: string): string {
    const isActive = this.activeFilter() === groupName;
    const hasActiveFilter = this.activeFilter() !== null;
    const baseClasses =
      'w-full block text-center text-white font-bold text-shadow-md text-sm sm:text-base px-2 py-2 rounded-md transition-all duration-300 cursor-pointer';

    if (isActive) {
      // Botão ativado: mantém o estilo atual
      return baseClasses;
    } else if (hasActiveFilter) {
      // Botão desativado: sem fundo sólido, usa ring para destaque e gradiente com opacidade
      return (
        baseClasses +
        ' opacity-60 ring-2 scale-95 hover:opacity-90 hover:scale-100 ' +
        this.getInactiveRingStyle(groupName)
      );
    }

    return baseClasses;
  }

  public getInactiveRingStyle(groupName: string): string {
    // Ring com a cor específica de cada grupo para badges desativados
    switch (groupName) {
      case 'alkali metals':
        return 'ring-red-400/70 bg-gradient-to-br from-red-500/20 via-red-700/20 to-red-900/20';
      case 'alkaline earth':
        return 'ring-orange-400/70 bg-gradient-to-br from-orange-500/20 via-orange-700/20 to-orange-900/20';
      case 'transition metal':
        return 'ring-yellow-400/70 bg-gradient-to-br from-yellow-500/20 via-yellow-700/20 to-yellow-900/20';
      case 'post-transition metal':
        return 'ring-green-400/70 bg-gradient-to-br from-green-500/20 via-green-700/20 to-green-900/20';
      case 'metalloid':
        return 'ring-blue-400/70 bg-gradient-to-br from-blue-500/20 via-blue-700/20 to-blue-900/20';
      case 'reactive nonmetal':
        return 'ring-slate-400/70 bg-gradient-to-br from-slate-500/20 via-slate-700/20 to-slate-900/20';
      case 'halogen':
        return 'ring-pink-400/70 bg-gradient-to-br from-pink-500/20 via-pink-700/20 to-pink-900/20';
      case 'noble gas':
        return 'ring-stone-400/70 bg-gradient-to-br from-stone-500/20 via-stone-700/20 to-stone-900/20';
      case 'lanthanide':
        return 'ring-cyan-400/70 bg-gradient-to-br from-cyan-500/20 via-cyan-700/20 to-cyan-900/20';
      case 'actinide':
        return 'ring-violet-400/70 bg-gradient-to-br from-violet-500/20 via-violet-700/20 to-violet-900/20';
      default:
        return 'ring-gray-400/70 bg-gradient-to-br from-gray-500/20 via-gray-700/20 to-gray-900/20';
    }
  }
}
