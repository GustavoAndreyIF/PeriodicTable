import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  signal,
} from '@angular/core';
import { PeriodicElement, PTService } from '../../services/ptservice';
import { PTDescription } from '../ptdescription/ptdescription';
import { PTElementsGroups } from '../ptelementsgroups/ptelementsgroups';
import { PTFilter } from '../ptfilter/ptfilter';
import {
  ElementPosition,
  ActiveFilter,
} from '../../../utils/interfaces/periodicableinterfaces';
import {
  ElementStyleHelpers,
  ELECTRONEGATIVITY_STYLES,
  CUSTOM_BLOCK_STYLES,
} from '../../../utils/styles/elements';

@Component({
  selector: 'app-periodictable',
  templateUrl: './periodictable.html',
  styleUrl: './periodictable.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PTDescription, PTElementsGroups, PTFilter],
})
export class PeriodicTableComponent implements OnInit {
  protected readonly loading = signal(true);
  protected readonly table = signal<(PeriodicElement | null)[][]>([]);
  protected readonly error = signal<string | null>(null);
  protected readonly activeFilter = signal<ActiveFilter | null>(null);

  constructor(private ptService: PTService) {}

  ngOnInit() {
    this.loadPeriodicTable();
  }

  protected loadPeriodicTable(): void {
    this.ptService.getElements().subscribe({
      next: (elements) => {
        const grid = this.buildPeriodicTable(elements);
        this.table.set(grid);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao carregar elementos da tabela periódica');
        this.loading.set(false);
        console.error('Erro ao carregar elementos:', err);
      },
    });
  }

  private buildPeriodicTable(
    elements: PeriodicElement[]
  ): (PeriodicElement | null)[][] {
    const periods = 9;
    const groups = 18;
    const grid: (PeriodicElement | null)[][] = Array.from(
      { length: periods }, // cria as linhas da tabela
      () => Array.from({ length: groups }, () => null) // cria as colunas
    );

    elements.forEach((element) => {
      const atomicNumber = Number(element['AtomicNumber']);
      const position = this.getElementPosition(atomicNumber);

      if (
        position && // 1. Verifica se position existe
        position.period >= 1 && // 2. Período deve ser >= 1
        position.period <= periods && // 3. Período deve ser <= 10
        position.group >= 1 && // 4. Grupo deve ser >= 1
        position.group <= groups // 5. Grupo deve ser <= 18
      ) {
        const periodIndex = position.period - 1;
        const groupIndex = position.group - 1;
        grid[periodIndex][groupIndex] = element;
      }
    });

    return grid;
  }

  private getElementPosition(atomicNumber: number): ElementPosition | null {
    // Mapa de posições baseado na estrutura real da tabela periódica
    const positionMap: { [key: number]: ElementPosition } = {
      // Período 1
      1: { period: 1, group: 1 }, // H
      2: { period: 1, group: 18 }, // He

      // Período 2
      3: { period: 2, group: 1 }, // Li
      4: { period: 2, group: 2 }, // Be
      5: { period: 2, group: 13 }, // B
      6: { period: 2, group: 14 }, // C
      7: { period: 2, group: 15 }, // N
      8: { period: 2, group: 16 }, // O
      9: { period: 2, group: 17 }, // F
      10: { period: 2, group: 18 }, // Ne

      // Período 3
      11: { period: 3, group: 1 }, // Na
      12: { period: 3, group: 2 }, // Mg
      13: { period: 3, group: 13 }, // Al
      14: { period: 3, group: 14 }, // Si
      15: { period: 3, group: 15 }, // P
      16: { period: 3, group: 16 }, // S
      17: { period: 3, group: 17 }, // Cl
      18: { period: 3, group: 18 }, // Ar

      // Período 4
      19: { period: 4, group: 1 }, // K
      20: { period: 4, group: 2 }, // Ca
      21: { period: 4, group: 3 }, // Sc
      22: { period: 4, group: 4 }, // Ti
      23: { period: 4, group: 5 }, // V
      24: { period: 4, group: 6 }, // Cr
      25: { period: 4, group: 7 }, // Mn
      26: { period: 4, group: 8 }, // Fe
      27: { period: 4, group: 9 }, // Co
      28: { period: 4, group: 10 }, // Ni
      29: { period: 4, group: 11 }, // Cu
      30: { period: 4, group: 12 }, // Zn
      31: { period: 4, group: 13 }, // Ga
      32: { period: 4, group: 14 }, // Ge
      33: { period: 4, group: 15 }, // As
      34: { period: 4, group: 16 }, // Se
      35: { period: 4, group: 17 }, // Br
      36: { period: 4, group: 18 }, // Kr

      // Período 5
      37: { period: 5, group: 1 }, // Rb
      38: { period: 5, group: 2 }, // Sr
      39: { period: 5, group: 3 }, // Y
      40: { period: 5, group: 4 }, // Zr
      41: { period: 5, group: 5 }, // Nb
      42: { period: 5, group: 6 }, // Mo
      43: { period: 5, group: 7 }, // Tc
      44: { period: 5, group: 8 }, // Ru
      45: { period: 5, group: 9 }, // Rh
      46: { period: 5, group: 10 }, // Pd
      47: { period: 5, group: 11 }, // Ag
      48: { period: 5, group: 12 }, // Cd
      49: { period: 5, group: 13 }, // In
      50: { period: 5, group: 14 }, // Sn
      51: { period: 5, group: 15 }, // Sb
      52: { period: 5, group: 16 }, // Te
      53: { period: 5, group: 17 }, // I
      54: { period: 5, group: 18 }, // Xe

      // Período 6
      55: { period: 6, group: 1 }, // Cs
      56: { period: 6, group: 2 }, // Ba
      // Lantanídeos (57-71) vão para o período 8
      57: { period: 8, group: 3 }, // La
      58: { period: 8, group: 4 }, // Ce
      59: { period: 8, group: 5 }, // Pr
      60: { period: 8, group: 6 }, // Nd
      61: { period: 8, group: 7 }, // Pm
      62: { period: 8, group: 8 }, // Sm
      63: { period: 8, group: 9 }, // Eu
      64: { period: 8, group: 10 }, // Gd
      65: { period: 8, group: 11 }, // Tb
      66: { period: 8, group: 12 }, // Dy
      67: { period: 8, group: 13 }, // Ho
      68: { period: 8, group: 14 }, // Er
      69: { period: 8, group: 15 }, // Tm
      70: { period: 8, group: 16 }, // Yb
      71: { period: 8, group: 17 }, // Lu

      72: { period: 6, group: 4 }, // Hf
      73: { period: 6, group: 5 }, // Ta
      74: { period: 6, group: 6 }, // W
      75: { period: 6, group: 7 }, // Re
      76: { period: 6, group: 8 }, // Os
      77: { period: 6, group: 9 }, // Ir
      78: { period: 6, group: 10 }, // Pt
      79: { period: 6, group: 11 }, // Au
      80: { period: 6, group: 12 }, // Hg
      81: { period: 6, group: 13 }, // Tl
      82: { period: 6, group: 14 }, // Pb
      83: { period: 6, group: 15 }, // Bi
      84: { period: 6, group: 16 }, // Po
      85: { period: 6, group: 17 }, // At
      86: { period: 6, group: 18 }, // Rn

      // Período 7
      87: { period: 7, group: 1 }, // Fr
      88: { period: 7, group: 2 }, // Ra
      // Actinídeos (89-103) vão para o período 9
      89: { period: 9, group: 3 }, // Ac
      90: { period: 9, group: 4 }, // Th
      91: { period: 9, group: 5 }, // Pa
      92: { period: 9, group: 6 }, // U
      93: { period: 9, group: 7 }, // Np
      94: { period: 9, group: 8 }, // Pu
      95: { period: 9, group: 9 }, // Am
      96: { period: 9, group: 10 }, // Cm
      97: { period: 9, group: 11 }, // Bk
      98: { period: 9, group: 12 }, // Cf
      99: { period: 9, group: 13 }, // Es
      100: { period: 9, group: 14 }, // Fm
      101: { period: 9, group: 15 }, // Md
      102: { period: 9, group: 16 }, // No
      103: { period: 9, group: 17 }, // Lr

      104: { period: 7, group: 4 }, // Rf
      105: { period: 7, group: 5 }, // Db
      106: { period: 7, group: 6 }, // Sg
      107: { period: 7, group: 7 }, // Bh
      108: { period: 7, group: 8 }, // Hs
      109: { period: 7, group: 9 }, // Mt
      110: { period: 7, group: 10 }, // Ds
      111: { period: 7, group: 11 }, // Rg
      112: { period: 7, group: 12 }, // Cn
      113: { period: 7, group: 13 }, // Nh
      114: { period: 7, group: 14 }, // Fl
      115: { period: 7, group: 15 }, // Mc
      116: { period: 7, group: 16 }, // Lv
      117: { period: 7, group: 17 }, // Ts
      118: { period: 7, group: 18 }, // Og
    };

    return positionMap[atomicNumber] || null;
  }

  protected getFormattedAtomicMass(atomicMass: string | number | null): string {
    if (!atomicMass) return '';
    const mass = Number(atomicMass);
    return mass % 1 === 0 ? mass.toString() : mass.toFixed(2);
  }

  protected getElementColor(element: PeriodicElement): string {
    const currentFilter = this.activeFilter();

    // Filtro de eletronegatividade ativo
    if (currentFilter?.type === 'electronegativity') {
      const electronegativity = this.getElementElectronegativity(element);
      const atomicNumber = Number(element['AtomicNumber']);
      const isLanthanide = atomicNumber >= 57 && atomicNumber <= 71;

      if (electronegativity > 0) {
        const skyLevel =
          ELECTRONEGATIVITY_STYLES.getColorLevel(electronegativity);
        return ELECTRONEGATIVITY_STYLES.getActiveStyle(skyLevel, isLanthanide);
      } else {
        return ELECTRONEGATIVITY_STYLES.getInactiveStyle(isLanthanide);
      }
    }

    // Filtros de grupo e elementos sem filtro
    const groupName = this.getElementGroup(element);
    const state = this.getElementState(element);

    if (state === 'dimmed') {
      return ElementStyleHelpers.getDimmedStyle(groupName);
    }

    return ElementStyleHelpers.getActiveStyle(groupName);
  }

  private getElementElectronegativity(element: PeriodicElement): number {
    const electronegativity = element['Electronegativity'];
    if (!electronegativity || electronegativity === '') {
      return 0; // Valor padrão para elementos sem eletronegatividade
    }
    const value = parseFloat(electronegativity.toString());
    return isNaN(value) ? 0 : value;
  }

  protected toggleFilter(groupName: string): void {
    // Se o filtro atual for o mesmo, desativa. Senão, ativa o novo filtro
    const current = this.activeFilter();
    if (current?.type === 'group' && current.value === groupName) {
      this.activeFilter.set(null);
    } else {
      this.activeFilter.set({ type: 'group', value: groupName });
    }
  }

  protected setFilter(
    filterType: ActiveFilter['type'],
    filterValue: string
  ): void {
    // Método genérico para definir qualquer tipo de filtro
    const current = this.activeFilter();
    if (current?.type === filterType && current.value === filterValue) {
      this.activeFilter.set(null);
    } else {
      this.activeFilter.set({ type: filterType, value: filterValue });
    }
  }

  protected onPropertyFilterToggle(filterData: {
    type: string;
    value: string;
  }): void {
    this.setFilter(filterData.type as ActiveFilter['type'], filterData.value);
  }

  private getElementGroup(element: PeriodicElement): string {
    const atomicNumber = Number(element['AtomicNumber']);
    const groupBlock = element['GroupBlock']?.toString().toLowerCase() || '';

    // Lantanídeos (57-71)
    if (atomicNumber >= 57 && atomicNumber <= 71) {
      return 'lanthanide';
    }

    // Actinídeos (89-103)
    if (atomicNumber >= 89 && atomicNumber <= 103) {
      return 'actinide';
    }

    // Baseado no GroupBlock
    if (groupBlock.includes('alkali') && !groupBlock.includes('alkaline')) {
      return 'alkali metals';
    }

    if (groupBlock.includes('alkaline')) {
      return 'alkaline earth';
    }

    if (
      groupBlock.includes('transition') &&
      !groupBlock.includes('post-transition')
    ) {
      return 'transition metal';
    }

    if (groupBlock.includes('post-transition metal')) {
      return 'post-transition metal';
    }

    if (groupBlock.includes('metalloid')) {
      return 'metalloid';
    }

    // Halogênios são específicos (F, Cl, Br, I, At)
    if (groupBlock.includes('halogen')) {
      return 'halogen';
    }

    // Outros nonmetais (C, N, O, P, S, Se)
    if (groupBlock.includes('nonmetal') && !groupBlock.includes('halogen')) {
      return 'reactive nonmetal';
    }

    if (groupBlock.includes('noble')) {
      return 'noble gas';
    }

    return 'unknown';
  }

  protected getElementState(element: PeriodicElement): 'active' | 'dimmed' {
    const currentFilter = this.activeFilter();
    if (!currentFilter) return 'active';

    // Filtro de grupo
    if (currentFilter.type === 'group') {
      const elementGroup = this.getElementGroup(element);
      return elementGroup === currentFilter.value ? 'active' : 'dimmed';
    }

    // Filtro de eletronegatividade - apenas elementos com eletronegatividade > 0 ficam ativos
    if (currentFilter.type === 'electronegativity') {
      const electronegativity = this.getElementElectronegativity(element);
      return electronegativity > 0 ? 'active' : 'dimmed';
    }

    // Para outros tipos de filtro, retorna active por enquanto
    return 'active';
  }

  protected getCustomBlockColor(groupName: string): string {
    const currentFilter = this.activeFilter();

    // Se filtro de eletronegatividade estiver ativo, usa estilos específicos
    if (currentFilter?.type === 'electronegativity') {
      if (groupName === 'lanthanide') {
        return ELECTRONEGATIVITY_STYLES.customBlocks.lanthanide.active;
      } else if (groupName === 'actinide') {
        return ELECTRONEGATIVITY_STYLES.customBlocks.actinide.active;
      }
      return ElementStyleHelpers.getBaseStyle('unknown');
    }

    // Para filtros de grupo, usa estilos específicos dos blocos personalizados
    const isActive =
      !currentFilter ||
      (currentFilter.type === 'group' && currentFilter.value === groupName);

    if (isActive) {
      return (
        CUSTOM_BLOCK_STYLES[groupName]?.active ||
        ElementStyleHelpers.getBaseStyle('unknown')
      );
    } else {
      return (
        CUSTOM_BLOCK_STYLES[groupName]?.inactive ||
        ElementStyleHelpers.getDimmedStyle(groupName)
      );
    }
  }
}
