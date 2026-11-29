// Fotografias do site: ficheiros em src/assets/img/photos/<nome>-<largura>.webp
// Todas gratuitas para uso comercial (licenças Unsplash e Pexels), sem obrigação de citar o autor.
// A origem fica registada aqui para referência.

export const PHOTOS = {
  lobby: {
    ratio: [21, 9], widths: [1200, 2400],
    alt: { pt: 'Átrio de hotel com luz natural e chão de mármore', en: 'Hotel lobby with natural light and a marble floor' },
    source: 'Unsplash', url: 'https://unsplash.com/photos/large-ornate-lobby-with-bright-natural-light-Qr66Nq7ccuc',
  },
  'quarto-lencol': {
    ratio: [3, 2], widths: [800, 1400],
    alt: { pt: 'Mãos de luvas brancas a esticar o lençol de uma cama de hotel', en: 'White-gloved hands smoothing the sheet on a hotel bed' },
    source: 'Pexels', url: 'https://www.pexels.com/photo/woman-fixing-the-linen-of-a-bed-6466479/',
  },
  'mesa-restaurante': {
    ratio: [3, 2], widths: [800, 1400],
    alt: { pt: 'Mesa de restaurante posta com copos, pão e flores', en: 'Restaurant table set with glasses, bread and flowers' },
    source: 'Unsplash', url: 'https://unsplash.com/photos/table-setting-with-wine-glasses-bread-and-flowers-k0wvSVWwcAo',
  },
  obra: {
    ratio: [4, 3], widths: [800, 1400],
    alt: { pt: 'Espaço interior em obra, com ferramentas no chão', en: 'Interior space under construction, with tools on the floor' },
    source: 'Pexels', url: 'https://www.pexels.com/photo/renovation-of-interior-15124969/',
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
  suite: {
    ratio: [21, 9], widths: [1200, 2400],
    alt: { pt: 'Suite de hotel com sofá, mesa e champanhe', en: 'Hotel suite with a sofa, a table and champagne' },
    source: 'Unsplash', url: 'https://unsplash.com/photos/luxurious-hotel-suite-with-champagne-and-snacks-6WYRmkmfuDQ',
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
  'pre-abertura': 'obra',
  operacao: 'analise',
  restauracao: 'carta',
  proprietario: 'reuniao',
  lideranca: 'empregado',
  'inteligencia-artificial': 'rececao-tablet',
};
