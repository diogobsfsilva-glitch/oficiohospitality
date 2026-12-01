// Fotografias do site: ficheiros em src/assets/img/photos/<nome>-<largura>.webp
// Todas gratuitas para uso comercial (licenças Unsplash e Pexels), sem obrigação de citar o autor.
// A origem fica registada aqui para referência.

export const PHOTOS = {
  'hero-restaurante': {
    ratio: [1231, 1339], widths: [800, 1231],
    alt: { pt: 'Sala de restaurante com candeeiros de globos, uma árvore, o bar ao fundo e mesas postas', en: 'Restaurant dining room with globe chandeliers, a tree, the bar behind and set tables' },
    source: 'Imagens do cliente (direitos próprios)', url: '',
  },
  'quarto-hotel-retrato': {
    ratio: [4, 5], widths: [700, 1058],
    alt: { pt: 'Quarto de hotel de luxo ao pôr do sol, com banheira junto à janela e vista para o mar', en: 'Luxury hotel room at sunset, with a bathtub by the window and a sea view' },
    source: 'Imagens do cliente (direitos próprios)', url: '',
  },
  'pre-abertura-planta': {
    ratio: [16, 9], widths: [800, 1474],
    alt: { pt: 'Planta de arquitetura com capacete de obra, maqueta de uma casa, régua e fita métrica, e uma mão a tomar notas', en: 'Architectural floor plan with a hard hat, a model house, a ruler and a tape measure, and a hand taking notes' },
    source: 'Imagens do cliente (direitos próprios)', url: '',
  },
  engrenagens: {
    ratio: [5, 3], widths: [800, 976],
    alt: { pt: 'Várias mãos a encaixar engrenagens de madeira numa mesa', en: 'Several hands fitting wooden gears together on a table' },
    source: 'Imagens do cliente (direitos próprios), tom ajustado', url: '',
  },
  reuniao: {
    ratio: [4, 3], widths: [800, 1400],
    alt: { pt: 'Sala de reuniões com mesa e paredes revestidas a madeira', en: 'Meeting room with a table and wood-panelled walls' },
    source: 'Unsplash', url: 'https://images.unsplash.com/photo-1764810815228-b7f9432eec5c',
  },
  'ia-automacao': {
    ratio: [17, 20], widths: [700, 1036],
    alt: { pt: 'Pessoa ao portátil com um painel de automação de tarefas por inteligência artificial', en: 'Person at a laptop with an artificial intelligence task automation dashboard' },
    source: 'Imagens do cliente (direitos próprios), tom ajustado', url: '',
  },
  'spa-luxo': {
    ratio: [13, 15], widths: [700, 1040],
    alt: { pt: 'Spa de hotel de luxo com camas de massagem, velas e um tanque de água em pedra', en: 'Luxury hotel spa with treatment beds, candles and a stone water pool' },
    source: 'Imagens do cliente (direitos próprios), tom ajustado', url: '',
  },
  'rececao-luxo': {
    ratio: [4, 5], widths: [700, 1036],
    alt: { pt: 'Receção de hotel de luxo com balcão de mármore, chave numa bandeja e uma rececionista a atender uma hóspede', en: 'Luxury hotel front desk with a marble counter, a key on a tray and a receptionist welcoming a guest' },
    source: 'Imagens do cliente (direitos próprios), tom ajustado', url: '',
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
  operacao: 'engrenagens',
  restauracao: 'carta',
  proprietario: 'reuniao',
  lideranca: 'empregado',
  'inteligencia-artificial': 'ia-automacao',
  luxo: 'spa-luxo',
};
