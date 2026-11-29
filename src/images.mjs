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
  cozinha: {
    ratio: [4, 3], widths: [800, 1400],
    alt: { pt: 'Molho a ser servido sobre um prato de restaurante', en: 'Sauce being poured over a restaurant dish' },
    source: 'Unsplash', url: 'https://unsplash.com/photos/elegant-dining-hand-pouring-sauce-onto-a-gourmet-meal-ce8z4KPGRf8',
  },
  reuniao: {
    ratio: [4, 3], widths: [800, 1400],
    alt: { pt: 'Sala de reuniões com mesa e paredes revestidas a madeira', en: 'Meeting room with a table and wood-panelled walls' },
    source: 'Unsplash', url: 'https://images.unsplash.com/photo-1764810815228-b7f9432eec5c',
  },
  'mesa-detalhe': {
    ratio: [4, 3], widths: [800, 1400],
    alt: { pt: 'Mãos a colocar talheres numa mesa posta', en: 'Hands placing cutlery on a set table' },
    source: 'Pexels', url: 'https://www.pexels.com/photo/hands-putting-cutlery-on-table-14989536/',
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
};

// Fotografia de cada área de serviço (pelo id do serviço).
export const SERVICE_PHOTOS = {
  'pre-abertura': 'obra',
  operacao: 'analise',
  restauracao: 'cozinha',
  proprietario: 'reuniao',
  lideranca: 'mesa-detalhe',
  'inteligencia-artificial': 'rececao-tablet',
};
