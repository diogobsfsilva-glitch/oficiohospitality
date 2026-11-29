// Fotografias do site: ficheiros em src/assets/img/photos/<nome>-<largura>.webp
// Todas gratuitas para uso comercial (licenças Unsplash e Pexels), sem obrigação de citar o autor.
// A origem fica registada aqui para referência.

export const PHOTOS = {
  'quarto-hotel': {
    ratio: [16, 10], widths: [800, 1058],
    alt: { pt: 'Quarto de hotel de luxo ao pôr do sol, com banheira junto à janela e vista para o mar', en: 'Luxury hotel room at sunset, with a bathtub by the window and a sea view' },
    source: 'Imagens do cliente (direitos próprios)', url: '',
  },
  'sala-restaurante': {
    ratio: [16, 10], widths: [800, 1231],
    alt: { pt: 'Sala de restaurante com candeeiros de globos, bar ao fundo e mesas postas', en: 'Restaurant dining room with globe chandeliers, a bar behind and set tables' },
    source: 'Imagens do cliente (direitos próprios)', url: '',
  },
  'pre-abertura-planta': {
    ratio: [16, 9], widths: [800, 1474],
    alt: { pt: 'Planta de arquitetura com capacete de obra, maqueta de uma casa, régua e fita métrica, e uma mão a tomar notas', en: 'Architectural floor plan with a hard hat, a model house, a ruler and a tape measure, and a hand taking notes' },
    source: 'Imagens do cliente (direitos próprios)', url: '',
  },
  analise: {
    ratio: [4, 3], widths: [800, 1400],
    alt: { pt: 'Portátil com uma folha de cálculo numa secretária', en: 'Laptop showing a spreadsheet on a desk' },
    source: 'Unsplash', url: 'https://unsplash.com/photos/hand-operating-laptop-displaying-data-spreadsheet-on-a-desk-qLf_ML_Rfq8',
  },
  reuniao: {
    ratio: [4, 3], widths: [800, 1400],
    alt: { pt: 'Sala de reuniões com mesa e paredes revestidas a madeira', en: 'Meeting room with a table and wood-panelled walls' },
    source: 'Unsplash', url: 'https://images.unsplash.com/photo-1764810815228-b7f9432eec5c',
  },
  'rececao-tablet': {
    ratio: [4, 3], widths: [800, 1400],
    alt: { pt: 'Tablet na receção de um hotel, ao lado de uma campainha', en: 'Tablet at a hotel front desk, next to a service bell' },
    source: 'Unsplash', url: 'https://images.unsplash.com/photo-1558959357-685f9c7ace7b',
  },
  'spa-luxo': {
    ratio: [13, 15], widths: [700, 1040],
    alt: { pt: 'Spa de hotel de luxo com camas de massagem, velas e um tanque de água em pedra', en: 'Luxury hotel spa with treatment beds, candles and a stone water pool' },
    source: 'Imagens do cliente (direitos próprios), tom ajustado', url: '',
  },
  vinho: {
    ratio: [4, 5], widths: [700, 1200],
    alt: { pt: 'Vinho tinto a ser servido num copo', en: 'Red wine being poured into a glass' },
    source: 'Pexels', url: 'https://www.pexels.com/photo/crop-man-pouring-red-wine-in-glass-in-restaurant-3756623/',
  },
  empregado: {
    ratio: [4, 5], widths: [700, 1057],
    alt: { pt: 'Empregado de mesa a colocar copos numa mesa posta', en: 'Waiter placing glasses on a set table' },
    source: 'Imagens do cliente (direitos próprios)', url: '',
  },
  carta: {
    ratio: [4, 5], widths: [700, 1038],
    alt: { pt: 'Cartas de restaurante em pranchetas sobre uma mesa', en: 'Restaurant menus on clipboards on a table' },
    source: 'Imagens do cliente (direitos próprios)', url: '',
  },
  diogo: {
    ratio: [2, 3], widths: [640, 1200],
    alt: { pt: 'Diogo Fonseca e Silva', en: 'Diogo Fonseca e Silva' },
    source: 'Fotografia do cliente (direitos próprios), fundo desfocado', url: '',
  },
  'equipa-quarto': { ratio: [4, 5], widths: [240], alt: { pt: 'Governanta a preparar a cama de um quarto', en: 'Housekeeper preparing a bed' }, source: 'Imagens do cliente (direitos próprios)', url: '' },
  'equipa-room-service': { ratio: [4, 5], widths: [240], alt: { pt: 'Empregado com um carrinho de serviço de quartos', en: 'Waiter with a room service trolley' }, source: 'Imagens do cliente (direitos próprios)', url: '' },
  'equipa-bar': { ratio: [4, 5], widths: [240], alt: { pt: 'Bartender a servir um cocktail', en: 'Bartender pouring a cocktail' }, source: 'Imagens do cliente (direitos próprios)', url: '' },
  'equipa-cafe': { ratio: [4, 5], widths: [240], alt: { pt: 'Empregado a servir um café num lounge', en: 'Waiter serving coffee in a lounge' }, source: 'Imagens do cliente (direitos próprios)', url: '' },
  'equipa-cozinha': { ratio: [4, 5], widths: [240], alt: { pt: 'Chefe a empratar', en: 'Chef plating a dish' }, source: 'Imagens do cliente (direitos próprios)', url: '' },
  'equipa-governanta': { ratio: [4, 5], widths: [240], alt: { pt: 'Governanta a arrumar um quarto com vista', en: 'Housekeeper tidying a room with a view' }, source: 'Imagens do cliente (direitos próprios)', url: '' },
};

// Galeria «Onde o serviço acontece» na página inicial.
export const GALLERY = ['equipa-quarto', 'equipa-room-service', 'equipa-bar', 'equipa-cafe', 'equipa-cozinha', 'equipa-governanta'];

// Fotografia de cada área de serviço (pelo id do serviço).
export const SERVICE_PHOTOS = {
  'pre-abertura': 'pre-abertura-planta',
  operacao: 'analise',
  restauracao: 'carta',
  proprietario: 'reuniao',
  lideranca: 'empregado',
  'inteligencia-artificial': 'rececao-tablet',
  luxo: 'spa-luxo',
};
