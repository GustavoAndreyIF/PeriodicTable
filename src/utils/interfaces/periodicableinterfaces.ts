export interface ElementPosition {
  period: number;
  group: number;
}

export interface ActiveFilter {
  type:
    | 'group'
    | 'electronegativity'
    | 'atomic-radius'
    | 'ionization-energy'
    | 'electron-affinity'
    | 'density'
    | 'melting-point'
    | 'boiling-point'
    | 'oxidation-states'
    | 'standard-state';
  value: string;
}