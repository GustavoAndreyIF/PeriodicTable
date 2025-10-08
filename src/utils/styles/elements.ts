export interface ElementStyles {
  base: string; // estilo base dos blocos, tamanhos responsivos, flexbox, transições, fontes, etc.
  active: string; // estilo para elementos ativos, ou seja, que se encaixam no filtro ativo.
  inactive: string; // estilo para elementos inativos, ou por não terem valores nos filtros, ou por não serem contemplados por eles. (padrão de estilo: fundo com tom mais transparente, opacidade reduzida, escala reduzida)
  hover: string; // estilo para elementos quando estão sendo "hovered"
}

// Classes base compartilhadas (tamanhos, layout, transições - sem cores)
export const BASE_ELEMENT_CLASSES =
  'group ring-2 w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-19 lg:h-19 xl:w-22 xl:h-22 flex flex-col justify-center items-center cursor-pointer transition-all duration-300 relative text-white';

// Classes para efeitos de hover (sem cores)
export const HOVER_EFFECTS =
  'shadow-md hover:shadow-xl hover:ring-2 hover:scale-175 hover:z-50';

// Classes para estados inativos (sem cores)
export const INACTIVE_STATE = 'opacity-60 hover:opacity-90';

// Padding especial para lantanídeos
export const LANTHANIDE_PADDING = 'mt-2 sm:mt-4';

// Estilos completos por grupo químico
export const ELEMENT_GROUP_STYLES: Record<string, ElementStyles> = {
  'alkali metals': {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-red-500 from-10% via-red-700 via-50% to-red-900 to-100% ring-2 ring-red-400/80 shadow-lg shadow-red-500/40 hover:ring-red-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-red-400/70 bg-gradient-to-br from-red-500/20 via-red-700/20 to-red-900/20`,
    hover: 'hover:ring-red-500/90 hover:scale-175 hover:z-50',
  },

  'alkaline earth': {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-orange-500 from-10% via-orange-700 via-50% to-orange-900 to-100% ring-2 ring-orange-400/80 shadow-lg shadow-orange-500/40 hover:ring-orange-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-orange-400/70 bg-gradient-to-br from-orange-500/20 via-orange-700/20 to-orange-900/20`,
    hover: 'hover:ring-orange-500/90 hover:scale-175 hover:z-50',
  },

  'transition metal': {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-yellow-500 from-10% via-yellow-700 via-50% to-yellow-900 to-100% ring-2 ring-yellow-400/80 shadow-lg shadow-yellow-500/40 hover:ring-yellow-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-yellow-400/70 bg-gradient-to-br from-yellow-500/20 via-yellow-700/20 to-yellow-900/20`,
    hover: 'hover:ring-yellow-500/90 hover:scale-175 hover:z-50',
  },

  'post-transition metal': {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-green-500 from-10% via-green-700 via-50% to-green-900 to-100% ring-2 ring-green-400/80 shadow-lg shadow-green-500/40 hover:ring-green-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-green-400/70 bg-gradient-to-br from-green-500/20 via-green-700/20 to-green-900/20`,
    hover: 'hover:ring-green-500/90 hover:scale-175 hover:z-50',
  },

  metalloid: {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-blue-500 from-10% via-blue-700 via-50% to-blue-900 to-100% ring-2 ring-blue-400/80 shadow-lg shadow-blue-500/40 hover:ring-blue-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-blue-400/70 bg-gradient-to-br from-blue-500/20 via-blue-700/20 to-blue-900/20`,
    hover: 'hover:ring-blue-500/90 hover:scale-175 hover:z-50',
  },

  'reactive nonmetal': {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-slate-500 from-10% via-slate-700 via-50% to-slate-900 to-100% ring-2 ring-slate-400/80 shadow-lg shadow-slate-500/40 hover:ring-slate-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-slate-400/70 bg-gradient-to-br from-slate-500/20 via-slate-700/20 to-slate-900/20`,
    hover: 'hover:ring-slate-500/90 hover:scale-175 hover:z-50',
  },

  halogen: {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-pink-500 from-10% via-pink-700 via-50% to-pink-900 to-100% ring-2 ring-pink-400/80 shadow-lg shadow-pink-500/40 hover:ring-pink-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-pink-400/70 bg-gradient-to-br from-pink-500/20 via-pink-700/20 to-pink-900/20`,
    hover: 'hover:ring-pink-500/90 hover:scale-175 hover:z-50',
  },

  'noble gas': {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-stone-500 from-10% via-stone-700 via-50% to-stone-900 to-100% ring-2 ring-stone-400/80 shadow-lg shadow-stone-500/40 hover:ring-stone-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-stone-400/70 bg-gradient-to-br from-stone-500/20 via-stone-700/20 to-stone-900/20`,
    hover: 'hover:ring-stone-500/90 hover:scale-175 hover:z-50',
  },

  lanthanide: {
    base: `${BASE_ELEMENT_CLASSES} ${LANTHANIDE_PADDING}`,
    active: `${BASE_ELEMENT_CLASSES} ${LANTHANIDE_PADDING} ${HOVER_EFFECTS} bg-gradient-to-br from-cyan-500 from-10% via-cyan-700 via-50% to-cyan-900 to-100% ring-2 ring-cyan-400/80 shadow-lg shadow-cyan-500/40 hover:ring-cyan-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${LANTHANIDE_PADDING} ${INACTIVE_STATE} ring-2 ring-cyan-400/70 bg-gradient-to-br from-cyan-500/20 via-cyan-700/20 to-cyan-900/20`,
    hover: 'hover:ring-cyan-500/90 hover:scale-175 hover:z-50',
  },

  actinide: {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-violet-500 from-10% via-violet-700 via-50% to-violet-900 to-100% ring-2 ring-violet-400/80 shadow-lg shadow-violet-500/40 hover:ring-violet-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-violet-400/70 bg-gradient-to-br from-violet-500/20 via-violet-700/20 to-violet-900/20`,
    hover: 'hover:ring-violet-500/90 hover:scale-175 hover:z-50',
  },

  unknown: {
    base: BASE_ELEMENT_CLASSES,
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-gray-500 from-10% via-gray-700 via-50% to-gray-900 to-100% ring-2 ring-gray-400/80 shadow-lg shadow-gray-500/40 hover:ring-gray-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-gray-400/70 bg-gradient-to-br from-gray-500/20 via-gray-700/20 to-gray-900/20`,
    hover: 'hover:ring-gray-500/90 hover:scale-175 hover:z-50',
  },
};

// Estilos para filtros de propriedades (eletronegatividade)
export const ELECTRONEGATIVITY_STYLES = {
  // Mapeamento de valores para cores sky
  getColorLevel: (electronegativity: number): string => {
    if (electronegativity === 0) return '950';
    if (electronegativity <= 1.0) return '950/70';
    if (electronegativity <= 1.3) return '900';
    if (electronegativity <= 1.6) return '900/70';
    if (electronegativity <= 1.9) return '800';
    if (electronegativity <= 2.2) return '800/70';
    if (electronegativity <= 2.5) return '700';
    if (electronegativity <= 2.8) return '700/70';
    if (electronegativity <= 3.2) return '600';
    if (electronegativity <= 3.6) return '600/70';
    if (electronegativity <= 3.9) return '500';
    return '500/70';
  },

  // Estilo para elementos com eletronegatividade
  getActiveStyle: (skyLevel: string, isLanthanide: boolean = false): string => {
    const baseWithPadding = isLanthanide
      ? `${BASE_ELEMENT_CLASSES} ${LANTHANIDE_PADDING}`
      : BASE_ELEMENT_CLASSES;
    return `${baseWithPadding} ${HOVER_EFFECTS} bg-sky-${skyLevel} ring-2 ring-sky-400/80 shadow-lg shadow-sky-500/40 hover:ring-sky-500/90`;
  },

  // Estilo para elementos sem eletronegatividade
  getInactiveStyle: (isLanthanide: boolean = false): string => {
    const baseWithPadding = isLanthanide
      ? `${BASE_ELEMENT_CLASSES} ${LANTHANIDE_PADDING}`
      : BASE_ELEMENT_CLASSES;
    return `${baseWithPadding} ${INACTIVE_STATE} ring-2 ring-sky-400/70 bg-gradient-to-br from-sky-500/20 via-sky-700/20 to-sky-900/20`;
  },

  // Estilos para blocos customizados (lantanídeos/actinídeos)
  customBlocks: {
    lanthanide: {
      active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-sky-700 ring-2 ring-sky-400/80 shadow-lg shadow-sky-500/40 hover:ring-sky-500/90`,
      inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} !bg-none ring-2 ring-sky-400/70 bg-gradient-to-br from-sky-500/20 via-sky-700/20 to-sky-900/20`,
    },
    actinide: {
      active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-sky-800 ring-2 ring-sky-400/80 shadow-lg shadow-sky-500/40 hover:ring-sky-500/90`,
      inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} !bg-none ring-2 ring-sky-400/70 bg-gradient-to-br from-sky-500/20 via-sky-700/20 to-sky-900/20`,
    },
  },
};

// Estilos específicos para blocos personalizados (placeholders) - SEM padding
export const CUSTOM_BLOCK_STYLES: Record<
  string,
  { active: string; inactive: string }
> = {
  lanthanide: {
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-cyan-500 from-10% via-cyan-700 via-50% to-cyan-900 to-100% ring-2 ring-cyan-400/80 shadow-lg shadow-cyan-500/40 hover:ring-cyan-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-cyan-400/70 bg-gradient-to-br from-cyan-500/20 via-cyan-700/20 to-cyan-900/20`,
  },
  actinide: {
    active: `${BASE_ELEMENT_CLASSES} ${HOVER_EFFECTS} bg-gradient-to-br from-violet-500 from-10% via-violet-700 via-50% to-violet-900 to-100% ring-2 ring-violet-400/80 shadow-lg shadow-violet-500/40 hover:ring-violet-500/90`,
    inactive: `${BASE_ELEMENT_CLASSES} ${INACTIVE_STATE} ring-2 ring-violet-400/70 bg-gradient-to-br from-violet-500/20 via-violet-700/20 to-violet-900/20`,
  },
};

// Helpers para usar os estilos
export const ElementStyleHelpers = {
  // Obtém estilo ativo para um grupo
  getActiveStyle: (groupName: string): string => {
    return (
      ELEMENT_GROUP_STYLES[groupName]?.active ||
      ELEMENT_GROUP_STYLES['unknown'].active
    );
  },

  // Obtém estilo inativo para um grupo
  getInactiveStyle: (groupName: string): string => {
    return (
      ELEMENT_GROUP_STYLES[groupName]?.inactive ||
      ELEMENT_GROUP_STYLES['unknown'].inactive
    );
  },

  // Obtém estilo base para um grupo
  getBaseStyle: (groupName: string): string => {
    return (
      ELEMENT_GROUP_STYLES[groupName]?.base ||
      ELEMENT_GROUP_STYLES['unknown'].base
    );
  },

  // Obtém estilo com hover para um grupo
  getHoverStyle: (groupName: string): string => {
    return (
      ELEMENT_GROUP_STYLES[groupName]?.hover ||
      ELEMENT_GROUP_STYLES['unknown'].hover
    );
  },

  // Estilo para elementos dimmed (remove gradiente para filtros de grupo)
  getDimmedStyle: (groupName: string): string => {
    const inactiveStyle =
      ELEMENT_GROUP_STYLES[groupName]?.inactive ||
      ELEMENT_GROUP_STYLES['unknown'].inactive;
    // Remove o gradiente de fundo, mantendo só as outras propriedades
    return inactiveStyle.replace(/bg-gradient-to-br.*?to-\w+-900\/20/, '');
  },
};
