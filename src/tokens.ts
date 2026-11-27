// Exact design tokens from Figma / Doop Mode 1.tokens.json
export const tokens = {
  colors: {
    black: '#0F0506',
    white: '#FCFCED',
    darkGarnet: '#69140E',
    rustBrown: '#A44200',
    bronze: '#D58936',
    
    // Foundation White
    foundationWhite: {
      W50: '#FFFFFD',
      W75: '#FEFEF8', // Main screen background rgb(254, 254, 248)
      W100: '#FDFDF5',
      W200: '#FDFDF0',
      W300: '#FCFCED',
      W400: '#B0B0A6',
      W500: '#9A9A91',
    },

    // Foundation Neutral
    foundationNeutral: {
      N50: '#E7E6E6', // Divider line
      N75: '#9D9999', // Placeholders rgb(157, 153, 153)
      N100: '#746E6F', // Subtext rgb(87, 83, 78)
      N200: '#383030', // Eye icon stroke
      N300: '#0F0506', // Primary dark text
      N400: '#0B0404',
      N500: '#090304',
    },

    // Foundation Dark Garnet
    foundationDarkGarnet: {
      D50: '#F0E8E7',
      D75: '#C29F9C',
      D100: '#A87773',
      D200: '#833C37',
      D300: '#69140E', // Accent icons
      D400: '#4A0E0A',
      D500: '#400C09',
    },

    // Foundation Rust Brown
    foundationRustBrown: {
      R50: '#F6ECE6', // Secondary button & card background rgb(246, 236, 230)
      R75: '#DAB296',
      R100: '#CA916B',
      R200: '#B3622B',
      R300: '#A44200',
      R400: '#732E00',
      R500: '#642800',
    },

    // Foundation Bronze
    foundationBronze: {
      B50: '#FBF3EB', // Input container background rgb(251, 243, 235)
      B75: '#EECFAD',
      B100: '#E7BB8A',
      B200: '#DC9D58',
      B300: '#D58936', // Primary CTA button background
      B400: '#956026',
      B500: '#825421',
    },

    heading: 'rgb(28, 25, 23)',
    body: 'rgb(15, 5, 6)',
    muted: 'rgb(87, 83, 78)',
  },

  // Spacing & Numbering Scale from C-P-G-S-S tokens
  spacing: {
    0: 0,
    1: 1,
    1.5: 1.5,
    2: 2,
    4: 4,
    8: 8,
    10: 10,
    12: 12,
    16: 16,
    20: 20,
    24: 24,
    28: 28,
    32: 32,
    36: 36,
    40: 40,
    44: 44,
    48: 48,
    52: 52,
    56: 56,
    60: 60,
    64: 64,
  },

  radii: {
    frame: 32,
    card: 12,
    input: 8,
    badge: 4,
    pill: 12,
  },

  typography: {
    display: "'Mona Sans Condensed', sans-serif",
    body: "'Jost', sans-serif",
    button: "'Arimo', sans-serif",
  }
} as const;

