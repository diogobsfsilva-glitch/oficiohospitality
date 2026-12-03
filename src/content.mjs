// Todo o texto do site, em português (pt) e inglês (en).
// As duas línguas têm exatamente a mesma estrutura: ao editar uma, editar a outra.

export const PAGES = {
  home:       { pt: '',             en: 'en/' },
  services:   { pt: 'servicos/',    en: 'en/services/' },
  luxury:     { pt: 'servicos/luxo/', en: 'en/services/luxury/' },
  about:      { pt: 'sobre/',       en: 'en/about/' },
  contact:    { pt: 'contacto/',    en: 'en/contact/' },
  privacy:    { pt: 'privacidade/', en: 'en/privacy/' },
};

const SERVICE_IDS = ['pre-abertura', 'operacao', 'restauracao', 'proprietario', 'lideranca', 'inteligencia-artificial', 'luxo'];

export const content = {
  /* ------------------------------------------------------------------ */
  pt: {
    htmlLang: 'pt-PT',
    ogLocale: 'pt_PT',
    langName: 'Português',
    otherLangLabel: 'EN',
    otherLangName: 'English',
    skip: 'Saltar para o conteúdo',
    nav: { home: 'Início', services: 'Serviços', luxury: 'Luxo', about: 'Quem somos', contact: 'Contacto', menu: 'Menu', close: 'Fechar' },
    cta: {
      contact: 'Contactar',
      services: 'Ver serviços',
      whatsapp: 'WhatsApp',
      message: 'Enviar mensagem',
      allServices: 'Ver todos os serviços',
    },
    placeholder: 'a definir',

    footer: {
      line: 'Consultoria em hotelaria e restauração para proprietários e investidores.',
      privacy: 'Política de privacidade',
      rights: 'Todos os direitos reservados.',
      contacts: 'Contactos',
      pages: 'Páginas',
    },

    finalCta: {
      eyebrow: 'Contacto',
      labels: { email: 'E-mail', phone: 'Telefone', whatsapp: 'WhatsApp', linkedin: 'LinkedIn' },
      form: 'Escrever pelo formulário',
      title: 'Tem um projeto em mãos?',
      text: 'Uma primeira conversa, sem compromisso. Costuma chegar para perceber onde está o problema e se faz sentido trabalharmos juntos.',
      or: 'Também pode',
      whatsapp: 'falar por WhatsApp',
      orWord: 'ou',
      call: 'ligar para',
    },

    /* ---------------------------- HOME ------------------------------ */
    home: {
      title: 'Ofício Hospitality | Consultoria em hotelaria e restauração',
      description: 'Consultoria em hotelaria e restauração para proprietários e investidores. Pré-abertura de hotéis, melhoria operacional, F&B, hotelaria de luxo e aplicações de IA.',
      hero: {
        title: 'Hotéis e restaurantes mais rentáveis, do conceito à operação.',
        text: 'Para proprietários e investidores que vão abrir um hotel, lançar um restaurante ou perceber porque é que as contas não fecham.',
        quote: 'A hospitalidade é um ofício. Faz-se todos os dias, em cada detalhe.',
        linkedin: 'Ver perfil no LinkedIn',
        kicker: 'Consultoria em hotelaria e restauração · Portugal',
      },
      eyebrows: { audiences: 'Para quem', services: 'Serviços', luxury: 'Luxo', approach: 'Abordagem', gallery: 'Equipas', method: 'Método' },
      audiences: {
        title: 'Para proprietários de hotéis e de restaurantes',
        hotels: {
          title: 'Hotéis',
          text: 'Vai abrir, reposicionar ou tornar mais rentável um hotel.',
          items: [
            'Pré-abertura e abertura',
            'Diagnóstico de operação e rentabilidade',
            'Representação do proprietário junto do operador',
            'Gestão interina em fases de transição',
            'Aplicações de IA para a operação',
          ],
          link: 'Serviços para hotéis',
          anchor: 'pre-abertura',
        },
        restaurants: {
          title: 'Restaurantes',
          text: 'Vai lançar um conceito ou precisa que o restaurante dê lucro.',
          items: [
            'Conceito, carta e posicionamento',
            'Fichas técnicas e food cost',
            'Organização de sala e cozinha',
            'Formação de chefias e equipas',
            'Aplicações de IA para a operação',
          ],
          link: 'Serviços para restaurantes',
          anchor: 'restauracao',
        },
      },
      gallery: 'Onde o serviço acontece',
      servicesTitle: 'Sete áreas de trabalho',
      servicesText: 'Cada projeto começa num destes pontos. Muitos acabam por cruzar mais do que um.',
      luxury: {
        "title": "Hotelaria e restauração de luxo",
        "text": "Uma área dedicada a hotéis e restaurantes de luxo: standards internacionais, expectativas do cliente, preço e canais de venda.",
        "items": [
          "Standards LQA",
          "O que espera o cliente de luxo",
          "Estratégia de pricing",
          "Canais de venda especializados"
        ],
        "link": "Ver a área de luxo"
      },
      approach: {
        title: 'O que pode esperar',
        principles: [
          { title: 'Do lado de quem investe', text: 'Cada recomendação diz quanto custa e o que se espera ganhar com ela. A decisão é sempre do proprietário.' },
          { title: 'No terreno', text: 'Passamos tempo na obra, na cozinha e na receção, porque os relatórios raramente mostram o que está a correr mal.' },
          { title: 'Com números', text: 'Medimos antes e depois. Se o indicador não se mexe, revemos a medida.' },
        ],
      },
      faq: {
        title: 'Perguntas frequentes',
        items: [
          { q: 'Com que tipo de clientes trabalham?', a: 'Com proprietários e investidores de hotéis e restaurantes, sobretudo independentes: quem vai abrir, quem quer reposicionar e quem já tem o negócio a funcionar mas com margens abaixo do esperado.' },
          { q: 'Em que fase do projeto faz sentido falar connosco?', a: 'Em qualquer uma: na ideia ou no estudo, em obra ou pré-abertura, ou com o hotel ou restaurante já em operação. O que se decide antes de abrir é o que mais custa corrigir depois.' },
          { q: 'Como começa um trabalho?', a: 'Com uma conversa de trinta minutos, sem compromisso, para perceber o projeto e as prioridades. Se fizer sentido, seguem-se uma visita, a análise dos dados e uma proposta escrita.' },
          { q: 'Como são definidos os honorários?', a: 'Trabalhamos por projeto ou por avença mensal, conforme o trabalho. Em qualquer dos casos, o âmbito, os prazos e os honorários ficam definidos por escrito na proposta, antes de começar.' },
          { q: 'Quanto tempo dura um projeto?', a: 'Depende do âmbito de cada trabalho. A duração fica definida na proposta, com os pontos de situação previstos.' },
          { q: 'Trabalham fora de Lisboa?', a: 'Sim. Trabalhamos em todo o país e no estrangeiro.' },
          { q: 'Substituem a nossa equipa de direção?', a: 'Não. Trabalhamos no terreno com a sua equipa e, no fim, deixamos procedimentos, indicadores e pessoas preparadas para continuar. Em fases de transição podemos assumir a direção interina do hotel.' },
          { q: 'Podem ajudar a escolher um operador ou uma marca?', a: 'Sim. Faz parte da representação do proprietário: comparar operadores, marcas e afiliações, rever orçamentos e investimentos, e acompanhar a performance do ativo do lado de quem investe.' },
          { q: 'Preparam hotéis para auditorias LQA?', a: 'Sim. Fazemos o diagnóstico face aos standards antes da auditoria, os manuais por departamento, a formação, auditorias internas e cliente mistério, e acompanhamos a pontuação. Preparamos também para os standards da Forbes Travel Guide.' },
          { q: 'Que aplicações de IA desenvolvem?', a: 'Ferramentas feitas a partir dos processos do seu hotel ou restaurante: assistentes para pedidos e emails, dashboards e relatórios automáticos, e ferramentas para ensinar standards de serviço. A formação da equipa está incluída.' },
          { q: 'A informação do nosso negócio fica confidencial?', a: 'Sim. Tratamos toda a informação com confidencialidade e assinamos acordos de confidencialidade (NDA).' },
        ],
      },
      method: {
        title: 'Como trabalhamos',
        steps: [
          { title: 'Conversa', text: 'Trinta minutos para perceber o projeto, o momento e as prioridades.' },
          { title: 'Diagnóstico e proposta', text: 'Visita, análise de dados e uma proposta com âmbito, prazos e honorários definidos.' },
          { title: 'Execução', text: 'Trabalhamos no terreno com a sua equipa, com pontos de situação regulares.' },
          { title: 'Passagem', text: 'Procedimentos, indicadores e uma equipa preparada para continuar de forma autónoma.' },
        ],
      },
    },

    /* -------------------------- SERVIÇOS ---------------------------- */
    services: {
      title: 'Serviços | Ofício Hospitality',
      description: 'Pré-abertura de hotéis, diagnóstico operacional, consultoria de F&B e restauração, representação do proprietário, formação de equipas de liderança, aplicações de IA e hotelaria de luxo.',
      h1: 'Serviços',
      intro: 'Sete áreas, pensadas para hotéis e restaurantes independentes.',
      problems: 'Problemas habituais',
      includes: 'O que inclui',
      tags: { hotels: 'Hotéis', restaurants: 'Restaurantes' },
      forLabel: 'Para', and: 'e',
      items: [
        {
          id: SERVICE_IDS[0],
          title: 'Pré-abertura e abertura',
          short: 'Do estaleiro ao primeiro hóspede, sem improvisos.',
          intro: 'Os meses antes da abertura decidem como o hotel vai funcionar durante anos. Uma copa no sítio errado ou uma equipa contratada à pressa dificilmente se corrigem depois de abrir.',
          tags: ['hotels', 'restaurants'],
          problems: [
            'Obra atrasada e data de abertura em risco',
            'Espaços desenhados sem pensar em quem lá vai trabalhar',
            'Orçamento de pré-abertura que derrapa',
            'Equipa contratada tarde e sem tempo para formação',
            'Procedimentos e sistemas definidos só depois de abrir',
            'Primeiros meses com avaliações fracas que marcam a reputação',
          ],
          includes: [
            'Acompanhamento de obra do ponto de vista operacional',
            'Revisão de áreas, circuitos e equipamentos',
            'Coordenação de FF&E e OS&E',
            'Orçamento de pré-abertura e plano de contratação',
            'Recrutamento e formação das equipas',
            'Manuais de procedimentos e sistemas',
            'Soft opening e estabilização',
          ],
        },
        {
          id: SERVICE_IDS[1],
          title: 'Diagnóstico e melhoria operacional',
          short: 'Onde se está a perder margem e o que corrigir primeiro.',
          intro: 'Uma análise de como o hotel ou restaurante funciona hoje, com prioridades claras e metas que se conseguem medir.',
          tags: ['hotels', 'restaurants'],
          problems: [
            'Ocupação razoável mas margem abaixo do esperado',
            'Custos com pessoal a crescer mais do que a receita',
            'Dependência das OTA e comissões elevadas',
            'Preços definidos por intuição, sem revenue management',
            'Avaliações online a descer sem causa clara',
            'Falta de indicadores fiáveis para decidir',
          ],
          includes: [
            'Análise da conta de exploração e indicadores',
            'Organização, escalas e custos com pessoal',
            'Revenue management e distribuição',
            'Compras e negociação com fornecedores',
            'Padrões de serviço e satisfação do hóspede',
            'Plano de ação com metas e responsáveis',
          ],
        },
        {
          id: SERVICE_IDS[2],
          title: 'F&B e restauração',
          short: 'Restaurantes que se recomendam e que dão lucro.',
          intro: 'Do conceito à conta de exploração, em restaurantes independentes e no F&B de hotéis. A carta, a sala e a cozinha contam, mas o que costuma falhar primeiro são os custos.',
          tags: ['restaurants', 'hotels'],
          problems: [
            'Custos de matérias-primas elevados e food cost descontrolado',
            'Equipas com falta de formação',
            'Elevada rotatividade de colaboradores',
            'Carta extensa, com pratos pouco rentáveis',
            'Desperdício, quebras e stocks sem controlo',
            'Serviço inconsistente entre turnos',
            'F&B do hotel que dá prejuízo',
          ],
          includes: [
            'Conceito e posicionamento',
            'Carta e engenharia de menu',
            'Fichas técnicas e food cost',
            'Carta de vinhos',
            'Organização de sala e cozinha',
            'Banquetes e eventos',
            'Controlo de custos e stocks',
          ],
        },
        {
          id: SERVICE_IDS[3],
          title: 'Representação do proprietário e gestão interina',
          short: 'Um operador experiente do lado de quem investe.',
          intro: 'Acompanhamento do operador e da performance do ativo, ou direção do hotel durante uma transição.',
          tags: ['hotels'],
          problems: [
            'Contas do operador difíceis de ler e de comparar',
            'Resultados abaixo do orçamento sem plano de correção',
            'Investimentos pedidos sem justificação clara',
            'Dúvidas na escolha de operador, marca ou afiliação',
            'Saída do diretor-geral sem substituto preparado',
            'Proprietário sem tempo para acompanhar o ativo',
          ],
          includes: [
            'Acompanhamento do operador e da performance',
            'Revisão de orçamentos e investimentos',
            'Escolha de operador, marca ou afiliação',
            'Reporting regular ao proprietário',
            'Direção interina em fases de transição',
          ],
        },
        {
          id: SERVICE_IDS[4],
          title: 'Formação de equipas de liderança',
          short: 'Diretores e chefias que decidem bem sem depender de si.',
          intro: 'Desenvolvimento das pessoas que gerem o dia a dia, para que os padrões se mantenham quando o proprietário não está.',
          tags: ['hotels', 'restaurants'],
          problems: [
            'Tudo depende do proprietário ou do diretor',
            'Chefias promovidas pela técnica, sem preparação para liderar',
            'Rotatividade elevada de quadros intermédios',
            'Padrões de serviço que caem sem supervisão',
            'Dificuldade em recrutar e reter talento',
            'Objetivos pouco claros e falta de responsabilização',
          ],
          includes: [
            'Coaching de diretores e chefias',
            'Objetivos, indicadores e responsabilização',
            'Programas de formação de serviço',
            'Recrutamento de quadros',
            'Planos de sucessão',
          ],
        },
        {
          id: SERVICE_IDS[5],
          title: 'Aplicações de IA para hotelaria e restauração',
          short: 'Ferramentas feitas para a sua operação, que tiram trabalho repetitivo às equipas.',
          intro: 'Aplicações de inteligência artificial construídas a partir dos processos do seu hotel ou restaurante. O objetivo é prático: menos horas a copiar dados entre sistemas e relatórios prontos quando é preciso decidir.',
          tags: ['hotels', 'restaurants'],
          problems: [
            'Equipas a perder horas em tarefas manuais e repetitivas',
            'Informação espalhada por folhas de cálculo e sistemas que não comunicam',
            'Relatórios que chegam tarde demais para decidir',
            'Respostas lentas a pedidos e emails',
            'Standards de serviço difíceis de ensinar a equipas com muita rotatividade',
            'Ferramentas genéricas que não se ajustam à operação',
            'Vontade de usar IA sem saber por onde começar',
          ],
          includes: [
            'Levantamento de processos e oportunidades de automação',
            'Assistentes para pedidos e emails',
            'Dashboards e relatórios automáticos de indicadores',
            'Ferramentas para aprendizagem de standards de serviço',
            'Formação da equipa nas novas ferramentas',
          ],
        },
        {
          id: SERVICE_IDS[6],
          title: 'Hotelaria e restauração de luxo',
          short: 'Standards, preço e canais de venda para quem vende excelência.',
          intro: '',
          tags: ['hotels', 'restaurants'],
          problems: [],
          includes: [
            'Preparação e acompanhamento de auditorias LQA',
            'Standards de serviço e formação para o cliente de luxo',
            'Reconhecimento e histórico de clientes repetentes',
            'Estratégia de pricing e proteção da tarifa',
            'Entrada em consórcios, agências e programas de luxo',
          ],
          more: 'Ver a área de luxo em detalhe',
        },
      ],
    },

    /* -------------------------- QUEM SOMOS --------------------------- */
    about: {
      title: 'Quem somos | Ofício Hospitality',
      description: 'Diogo Fonseca e Silva, fundador da Ofício Hospitality: direção de operações hoteleiras, restauração, aberturas de hotéis e gestão de equipas grandes.',
      name: 'Diogo Fonseca e Silva',
      role: 'Fundador da Ofício Hospitality',
      photoAlt: 'Diogo Fonseca e Silva',
      photoMissing: 'Fotografia por enviar',
      bio: [
        'Diogo Fonseca e Silva fundou a Ofício Hospitality para pôr ao serviço de proprietários e investidores aquilo que aprendeu a dirigir hotéis e restaurantes por dentro.',
        'Tem uma longa experiência de direção em hotelaria de luxo e conhece por dentro as várias áreas de um hotel: operação, recursos humanos, vendas e marketing, revenue management, compras e F&B. Foi diretor-geral de diferentes hotéis e esteve à frente da abertura de vários, desde a obra e o recrutamento até as equipas estarem estáveis, nos primeiros meses.',
        'Tem também larga experiência em restauração. Foi proprietário de vários restaurantes, dirigiu uma cadeia de gelatarias em Portugal e deu aulas de controlo de custos de F&B numa escola de hotelaria. Conhece por isso de perto a criação de conceitos e cartas, a organização de sala e cozinha e o controlo de custos.',
        'É formado em gestão hoteleira e fez no INDEG-ISCTE um MBA e um curso de avaliação de investimentos imobiliários.',
        'Conhece bem a parte que não aparece nas fotografias: escalas, custos com pessoal, food cost, contas de exploração e a relação entre o operador e o proprietário. Também desenvolve aplicações de inteligência artificial para hotelaria, pensadas para tirar trabalho repetitivo às equipas.',
        'Parte de uma ideia simples. A hospitalidade é um ofício, e faz-se com equipas bem preparadas, padrões claros e números que se percebem.',
      ],
      linkedin: 'Ver perfil no LinkedIn',
    },

    /* ---------------------------- LUXO ------------------------------ */
    luxury: {
      "title": "Luxo | Ofício Hospitality",
      "description": "Consultoria para hotéis e restaurantes de luxo: standards LQA, expectativas do cliente de luxo, estratégia de pricing e canais de venda especializados.",
      "h1": "Hotelaria e restauração de luxo",
      "intro": "No luxo, a distância entre bom e excelente vê-se no preço que o cliente aceita pagar. Trabalhamos com hotéis e restaurantes de luxo nos standards de serviço e no preço, e também na forma de chegar a quem procura exatamente este tipo de produto.",
      "problemsTitle": "Problemas habituais",
      "problems": [
        "Pontuação LQA ou Forbes abaixo do que a coleção ou a afiliação exige",
        "Serviço tecnicamente correto, mas sem ligação ao hóspede",
        "Clientes repetentes que não são reconhecidos",
        "Preço abaixo do valor do produto, ou descontos que desvalorizam a marca",
        "Dependência das OTA e pouca presença nas agências de luxo",
        "Equipas sem formação específica para o cliente de luxo"
      ],
      "lqa": {
        "id": "lqa",
        "title": "Standards LQA",
        "text": [
          "A LQA (Leading Quality Assurance) é a empresa independente que audita hotéis, restaurantes e spas de luxo em todo o mundo, e cujos resultados são exigidos por várias coleções de luxo.",
          "Os auditores ficam alojados de forma anónima e avaliam mais de 1.000 standards, da reserva à saída: eficiência, limpeza, estado do produto, bem-estar e sustentabilidade. Avaliam também a inteligência emocional das equipas, ou seja, se o hóspede se sentiu reconhecido, ouvido e bem tratado."
        ],
        "howTitle": "Como ajudamos",
        "how": [
          "Diagnóstico face aos standards, antes da auditoria",
          "Manuais de standards para cada departamento",
          "Formação das equipas, incluindo inteligência emocional",
          "Auditorias internas e cliente mistério",
          "Plano de ação depois de cada auditoria",
          "Acompanhamento da pontuação até ao objetivo"
        ],
        "note": "Preparamos também hotéis para os standards da Forbes Travel Guide."
      },
      "guest": {
        "id": "cliente",
        "title": "O que espera o cliente de luxo",
        "intro": "Num hotel de luxo, a cama é quase a mesma de um bom quatro estrelas. O cliente paga a diferença em atenção: ser tratado pelo nome, não ter de pedir duas vezes, ninguém se esquecer do que pediu na última visita.",
        "items": [
          {
            "t": "Reconhecimento",
            "d": "Ser tratado pelo nome e ver as suas preferências lembradas, a partir da segunda visita."
          },
          {
            "t": "Antecipação",
            "d": "Ter o que precisa antes de o pedir."
          },
          {
            "t": "Personalização",
            "d": "A almofada que pediu da última vez já está no quarto. A mesa é a do costume."
          },
          {
            "t": "Discrição",
            "d": "Privacidade e um serviço presente sem ser intrusivo."
          },
          {
            "t": "Consistência",
            "d": "O mesmo nível em todos os momentos e em todos os turnos, do telefone ao pequeno-almoço."
          },
          {
            "t": "Tempo",
            "d": "Sem esperas nem burocracia, na chegada e na saída."
          },
          {
            "t": "Sentido de lugar",
            "d": "Experiências autênticas, ligadas à cultura, à gastronomia e aos vinhos da região."
          },
          {
            "t": "Contacto humano",
            "d": "Tecnologia que facilita, com uma pessoa sempre disponível."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Estratégia de pricing",
        "intro": "No luxo, o preço faz parte da marca. Um desconto para encher uma semana fraca ensina o cliente a esperar pelo próximo, e recuperar o preço demora muito mais do que baixá-lo.",
        "items": [
          "Preço definido pelo valor percebido e pelo posicionamento, não só pela concorrência",
          "Integridade e paridade de preços em todos os canais",
          "Valor acrescentado em vez de desconto: upgrades, créditos de spa ou restaurante, experiências",
          "Preço próprio para cada categoria de quarto e suite, com upselling antes da chegada",
          "Estadias mínimas e restrições nas datas de maior procura",
          "Tarifas negociadas para consórcios de agências de luxo",
          "Receita total por hóspede, não só ocupação: alojamento, F&B, spa e experiências",
          "Acompanhamento de ADR, RevPAR e índices face à concorrência direta"
        ]
      },
      "channels": {
        "id": "canais",
        "title": "Canais de venda especializados",
        "intro": "Muitos destes clientes reservam através de um agente ou de um programa em que já confiam. É por aí que convém começar, antes de abrir mais canais.",
        "groups": [
          {
            "t": "Consórcios de agências de luxo",
            "items": [
              "Virtuoso",
              "Signature Travel Network",
              "Serandipians"
            ]
          },
          {
            "t": "Programas de luxo",
            "items": [
              "American Express Fine Hotels + Resorts",
              "Programas de parceiros das grandes agências"
            ]
          },
          {
            "t": "Coleções e afiliações",
            "items": [
              "The Leading Hotels of the World",
              "Relais & Châteaux",
              "Preferred Hotels & Resorts",
              "Small Luxury Hotels of the World"
            ]
          },
          {
            "t": "Feiras e eventos",
            "items": [
              "ILTM Cannes",
              "Virtuoso Travel Week"
            ]
          },
          {
            "t": "Intermediários de confiança",
            "items": [
              "Travel designers e agências de luxo",
              "DMC especializadas",
              "Concierges e family offices"
            ]
          },
          {
            "t": "Canal direto",
            "items": [
              "Site e motor de reservas à altura do produto",
              "CRM e comunicação antes da chegada",
              "Programa para clientes repetentes"
            ]
          }
        ]
      },
      "more": {
        "id": "mais",
        "title": "Outros temas que fazem a diferença",
        "items": [
          {
            "t": "Guias e distinções",
            "d": "Posicionamento para a Forbes Travel Guide, as Chaves MICHELIN para hotéis e as estrelas MICHELIN para restaurantes."
          },
          {
            "t": "Recrutamento e formação",
            "d": "Perfis, línguas e postura para o luxo, com autonomia para resolver problemas na hora."
          },
          {
            "t": "Relação com o hóspede",
            "d": "Perfis e preferências registados e usados antes, durante e depois da estadia."
          },
          {
            "t": "F&B de luxo",
            "d": "Restaurante como motor de reputação, carta de vinhos, pequeno-almoço à carta e serviço de quartos."
          },
          {
            "t": "Spa e bem-estar",
            "d": "Oferta, standards de tratamento e receita do spa."
          },
          {
            "t": "Sustentabilidade credível",
            "d": "Práticas e certificações reconhecidas, que a LQA também avalia."
          },
          {
            "t": "Experiências e parcerias locais",
            "d": "Produtores, enólogos, artesãos e guias que dão ao hotel um sentido de lugar."
          },
          {
            "t": "Afiliação a coleções",
            "d": "Escolha da coleção certa e preparação da candidatura."
          }
        ]
      }
    },

    /* -------------------------- CONTACTO ---------------------------- */
    contact: {
      title: 'Contacto | Ofício Hospitality',
      description: 'Fale connosco por telefone, WhatsApp ou email sobre o seu projeto de hotel ou restaurante.',
      h1: 'Vamos falar do seu projeto',
      intro: 'Escolha a forma que lhe for mais prática. Respondemos pessoalmente a cada pedido.',
      channels: {
        phone: { title: 'Telefone', text: 'Para falar diretamente connosco.', action: 'Ligar' },
        whatsapp: { title: 'WhatsApp', text: 'Para uma pergunta rápida ou para combinar uma visita.', action: 'Abrir conversa' },
        email: { title: 'Email', text: 'Para enviar documentos ou uma descrição mais longa.', action: 'Escrever email' },
      },
      whatsappMessage: 'Olá, gostaria de falar sobre um projeto.',
      form: {
        title: 'Enviar mensagem',
        name: 'Nome',
        email: 'Email',
        phone: 'Telefone',
        optional: 'opcional',
        type: 'Tipo de projeto',
        types: ['Hotel', 'Restaurante', 'Outro'],
        stage: 'Fase do projeto',
        stages: ['Ideia ou estudo', 'Em obra ou pré-abertura', 'Em operação'],
        message: 'Mensagem',
        messageHelp: 'Localização, dimensão e o que gostaria de resolver.',
        consent: 'Aceito que os meus dados sejam usados para responder a este pedido, nos termos da',
        consentLink: 'política de privacidade',
        submit: 'Enviar mensagem',
        sending: 'A enviar...',
        success: 'Mensagem enviada. Obrigado, responderemos em breve.',
        mailtoNote: 'Abrimos o seu programa de email com a mensagem preenchida. Basta carregar em enviar.',
        error: 'Não foi possível enviar. Tente novamente ou use o email ou o WhatsApp.',
        required: 'Campo obrigatório.',
        invalidEmail: 'Indique um email válido.',
        consentRequired: 'É necessário aceitar para podermos responder.',
        subject: 'Novo contacto pelo site',
      },
    },

    /* ------------------------ PRIVACIDADE --------------------------- */
    privacy: {
      title: 'Política de privacidade | Ofício Hospitality',
      description: 'Como a Ofício Hospitality trata os dados pessoais enviados através do site.',
      h1: 'Política de privacidade',
      updated: 'Última atualização: novembro de 2026',
      sections: [
        { h: 'Responsável pelo tratamento', p: ['{company}'] },
        { h: 'Que dados recolhemos', p: ['Apenas os dados que nos envia pelo formulário de contacto, por email ou por WhatsApp: nome, email, telefone (opcional) e o conteúdo da mensagem.'] },
        { h: 'Para que os usamos', p: ['Para responder ao seu pedido e, se for o caso, preparar uma proposta. A base legal é o seu consentimento e as diligências pré-contratuais a seu pedido.'] },
        { h: 'Durante quanto tempo', p: ['Conservamos os dados enquanto durar o contacto e, se não houver relação comercial, no máximo 24 meses.'] },
        { h: 'Com quem partilhamos', p: ['Não vendemos nem cedemos dados a terceiros. O envio do formulário pode passar por um prestador de serviços de email que atua por nossa conta.'] },
        { h: 'Os seus direitos', p: ['Pode pedir acesso, retificação, apagamento ou limitação dos seus dados, e retirar o consentimento a qualquer momento, através de {email}. Pode também apresentar reclamação à Comissão Nacional de Proteção de Dados (www.cnpd.pt).'] },
        { h: 'Cookies', p: ['Este site não usa cookies de publicidade nem de análise. As fontes estão alojadas no próprio site.'] },
      ],
    },
  },

  /* ================================================================== */
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    langName: 'English',
    otherLangLabel: 'PT',
    otherLangName: 'Português',
    skip: 'Skip to content',
    nav: { home: 'Home', services: 'Services', luxury: 'Luxury', about: 'About us', contact: 'Contact', menu: 'Menu', close: 'Close' },
    cta: {
      contact: 'Get in touch',
      services: 'View services',
      whatsapp: 'WhatsApp',
      message: 'Send a message',
      allServices: 'See all services',
    },
    placeholder: 'to be set',

    footer: {
      line: 'Hotel and restaurant advisory for owners and investors.',
      privacy: 'Privacy policy',
      rights: 'All rights reserved.',
      contacts: 'Contact',
      pages: 'Pages',
    },

    finalCta: {
      eyebrow: 'Contact',
      labels: { email: 'E-mail', phone: 'Phone', whatsapp: 'WhatsApp', linkedin: 'LinkedIn' },
      form: 'Use the contact form',
      title: 'Working on a project?',
      text: 'A first conversation, with no commitment. It is usually enough to see where the problem lies and whether it makes sense to work together.',
      or: 'You can also',
      whatsapp: 'message on WhatsApp',
      orWord: 'or',
      call: 'call',
    },

    home: {
      title: 'Ofício Hospitality | Hotel and restaurant advisory',
      description: 'Hotel and restaurant advisory for owners and investors. Hotel pre-opening, operational improvement, F&B, luxury hospitality and AI applications.',
      hero: {
        title: 'More profitable hotels and restaurants, from concept to operation.',
        text: 'For owners and investors who are opening a hotel, launching a restaurant or trying to work out why the numbers don\'t add up.',
        quote: 'Hospitality is a craft, practised every day, in every detail.',
        linkedin: 'View LinkedIn profile',
        kicker: 'Hotel and restaurant advisory · Portugal',
      },
      eyebrows: { audiences: 'Who we work for', services: 'Services', luxury: 'Luxury', approach: 'Approach', gallery: 'Teams', method: 'Method' },
      audiences: {
        title: 'For hotel and restaurant owners',
        hotels: {
          title: 'Hotels',
          text: 'You are opening, repositioning or improving the profitability of a hotel.',
          items: [
            'Pre-opening and opening',
            'Operational and profitability review',
            'Owner representation with the operator',
            'Interim management during transitions',
            'AI applications for operations',
          ],
          link: 'Services for hotels',
          anchor: 'pre-abertura',
        },
        restaurants: {
          title: 'Restaurants',
          text: 'You are launching a concept or need your restaurant to make money.',
          items: [
            'Concept, menu and positioning',
            'Recipe costing and food cost',
            'Front and back of house organisation',
            'Training for managers and teams',
            'AI applications for operations',
          ],
          link: 'Services for restaurants',
          anchor: 'restauracao',
        },
      },
      gallery: 'Where service happens',
      servicesTitle: 'Seven areas of work',
      servicesText: 'Every project starts at one of these points. Many end up crossing more than one.',
      luxury: {
        "title": "Luxury hotels and restaurants",
        "text": "A dedicated area for luxury hotels and restaurants: international standards, guest expectations, pricing and sales channels.",
        "items": [
          "LQA standards",
          "What luxury guests expect",
          "Pricing strategy",
          "Specialised sales channels"
        ],
        "link": "See the luxury area"
      },
      approach: {
        title: 'What you can expect',
        principles: [
          { title: 'On the investor’s side', text: 'Every recommendation states what it costs and what it is expected to return. The decision is always the owner\'s.' },
          { title: 'On site', text: 'We spend time on the building site, in the kitchen and at the front desk, because reports rarely show what is going wrong.' },
          { title: 'In numbers', text: 'We measure before and after. If the indicator doesn\'t move, we revisit the measure.' },
        ],
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          { q: 'What kind of clients do you work with?', a: 'Owners and investors of hotels and restaurants, mostly independent ones: those about to open, those repositioning, and those whose business is running but with margins below expectations.' },
          { q: 'At what stage of a project should we talk to you?', a: 'At any stage: the idea or the study, construction or pre-opening, or with the hotel or restaurant already operating. What is decided before opening is what costs most to fix later.' },
          { q: 'How does an engagement start?', a: 'With a thirty-minute conversation, with no commitment, to understand the project and its priorities. If it makes sense, a visit, a review of the data and a written proposal follow.' },
          { q: 'How are fees set?', a: 'We work per project or on a monthly retainer, depending on the work. Either way, the scope, timelines and fees are set out in writing in the proposal before we start.' },
          { q: 'How long does a project take?', a: 'It depends on the scope of each engagement. The duration is set out in the proposal, along with the planned progress reviews.' },
          { q: 'Do you work outside Lisbon?', a: 'Yes. We work across Portugal and abroad.' },
          { q: 'Do you replace our management team?', a: 'No. We work on site with your team and, at the end, leave procedures, KPIs and people ready to carry on. During a transition we can take on interim management of the hotel.' },
          { q: 'Can you help us choose an operator or a brand?', a: 'Yes. It is part of owner representation: comparing operators, brands and affiliations, reviewing budgets and investments, and monitoring the asset\'s performance on the investor\'s side.' },
          { q: 'Do you prepare hotels for LQA audits?', a: 'Yes. We assess the hotel against the standards before the audit, write the manuals for each department, train the teams, run internal audits and mystery guests, and follow the score. We also prepare hotels for Forbes Travel Guide standards.' },
          { q: 'What AI applications do you build?', a: 'Tools built around the processes of your hotel or restaurant: assistants for requests and emails, automated dashboards and reports, and tools for teaching service standards. Team training is included.' },
          { q: 'Will our business information be kept confidential?', a: 'Yes. We treat all information as confidential and sign non-disclosure agreements (NDAs).' },
        ],
      },
      method: {
        title: 'How we work',
        steps: [
          { title: 'Conversation', text: 'Thirty minutes to understand the project, the timing and the priorities.' },
          { title: 'Review and proposal', text: 'A site visit, data analysis and a proposal with defined scope, timing and fees.' },
          { title: 'Delivery', text: 'Hands-on work with your team, with regular progress reviews.' },
          { title: 'Handover', text: 'Procedures, KPIs and a team ready to carry on independently.' },
        ],
      },
    },

    services: {
      title: 'Services | Ofício Hospitality',
      description: 'Hotel pre-opening, operational reviews, F&B and restaurant consulting, owner representation, leadership development, AI applications and luxury hospitality.',
      h1: 'Services',
      intro: 'Seven areas, designed for independent hotels and restaurants.',
      problems: 'Common problems',
      includes: 'What it includes',
      tags: { hotels: 'Hotels', restaurants: 'Restaurants' },
      forLabel: 'For', and: 'and',
      items: [
        {
          id: SERVICE_IDS[0],
          title: 'Pre-opening and opening',
          short: 'From building site to first guest, without improvising.',
          intro: 'The months before opening decide how a hotel will run for years. A pantry in the wrong place or a team hired in a rush is hard to fix after opening.',
          tags: ['hotels', 'restaurants'],
          problems: [
            'Construction running late and the opening date at risk',
            'Spaces designed without thinking about the people who work in them',
            'A pre-opening budget that keeps growing',
            'Teams hired late, with no time for training',
            'Procedures and systems only defined after opening',
            'Weak reviews in the first months that stick to the reputation',
          ],
          includes: [
            'Operational oversight of construction',
            'Review of areas, flows and equipment',
            'FF&E and OS&E coordination',
            'Pre-opening budget and hiring plan',
            'Team recruitment and training',
            'Standard operating procedures and systems',
            'Soft opening and stabilisation',
          ],
        },
        {
          id: SERVICE_IDS[1],
          title: 'Operational review and improvement',
          short: 'Where margin is being lost, and what to fix first.',
          intro: 'An analysis of how your hotel or restaurant runs today, with clear priorities and measurable targets.',
          tags: ['hotels', 'restaurants'],
          problems: [
            'Reasonable occupancy but margins below expectations',
            'Labour costs growing faster than revenue',
            'Reliance on OTAs and high commissions',
            'Prices set by instinct, without revenue management',
            'Online ratings slipping for no clear reason',
            'No reliable KPIs to base decisions on',
          ],
          includes: [
            'P&L and KPI analysis',
            'Organisation, rostering and labour cost',
            'Revenue management and distribution',
            'Procurement and supplier negotiation',
            'Service standards and guest satisfaction',
            'Action plan with targets and owners',
          ],
        },
        {
          id: SERVICE_IDS[2],
          title: 'F&B and restaurants',
          short: 'Restaurants people recommend, and that make money.',
          intro: 'From concept to P&L, in independent restaurants and hotel F&B. The menu, the dining room and the kitchen all matter, but what usually fails first is cost.',
          tags: ['restaurants', 'hotels'],
          problems: [
            'High raw material costs and food cost out of control',
            'Teams lacking training',
            'High staff turnover',
            'A long menu with low-margin dishes',
            'Waste, breakage and unmanaged stock',
            'Inconsistent service from shift to shift',
            'Hotel F&B that loses money',
          ],
          includes: [
            'Concept and positioning',
            'Menu design and engineering',
            'Recipe costing and food cost',
            'Wine list',
            'Front and back of house organisation',
            'Banqueting and events',
            'Cost and stock control',
          ],
        },
        {
          id: SERVICE_IDS[3],
          title: 'Owner representation and interim management',
          short: 'An experienced operator on the investor’s side.',
          intro: 'Oversight of the operator and of asset performance, or running the hotel through a transition.',
          tags: ['hotels'],
          problems: [
            'Operator reports that are hard to read and compare',
            'Results below budget with no recovery plan',
            'Capex requests without clear justification',
            'Uncertainty over operator, brand or affiliation',
            'A general manager leaving with no successor ready',
            'Owners without the time to oversee the asset',
          ],
          includes: [
            'Operator and performance oversight',
            'Budget and capex review',
            'Operator, brand or affiliation selection',
            'Regular owner reporting',
            'Interim general management',
          ],
        },
        {
          id: SERVICE_IDS[4],
          title: 'Leadership development',
          short: 'Managers who make good decisions without you in the room.',
          intro: 'Developing the people who run the day to day, so standards hold when the owner is not there.',
          tags: ['hotels', 'restaurants'],
          problems: [
            'Everything depends on the owner or the director',
            'Managers promoted for technical skill, not prepared to lead',
            'High turnover in middle management',
            'Service standards that slip without supervision',
            'Difficulty hiring and keeping talent',
            'Unclear objectives and little accountability',
          ],
          includes: [
            'Coaching for directors and managers',
            'Objectives, KPIs and accountability',
            'Service training programmes',
            'Management recruitment',
            'Succession planning',
          ],
        },
        {
          id: SERVICE_IDS[5],
          title: 'AI applications for hotels and restaurants',
          short: 'Tools built for your operation, taking repetitive work off your teams.',
          intro: 'Artificial intelligence applications built around the processes of your hotel or restaurant. The aim is practical: fewer hours copying data between systems, and reports ready when a decision is needed.',
          tags: ['hotels', 'restaurants'],
          problems: [
            'Teams losing hours to manual, repetitive tasks',
            'Information scattered across spreadsheets and systems that do not talk to each other',
            'Reports that arrive too late to act on',
            'Slow replies to requests and emails',
            'Service standards that are hard to teach to teams with high turnover',
            'Off-the-shelf tools that do not fit the operation',
            'Wanting to use AI without knowing where to start',
          ],
          includes: [
            'Process review and automation opportunities',
            'Assistants for requests and emails',
            'Automated KPI dashboards and reports',
            'Tools for learning service standards',
            'Team training on the new tools',
          ],
        },
        {
          id: SERVICE_IDS[6],
          title: 'Luxury hotels and restaurants',
          short: 'Standards, pricing and sales channels for those who sell excellence.',
          intro: '',
          tags: ['hotels', 'restaurants'],
          problems: [],
          includes: [
            'Preparing for and following up on LQA audits',
            'Service standards and training for luxury guests',
            'Recognising returning guests and keeping their history',
            'Pricing strategy and rate protection',
            'Access to luxury consortia, travel advisors and programmes',
          ],
          more: 'See the luxury area in detail',
        },
      ],
    },

    about: {
      title: 'About us | Ofício Hospitality',
      description: 'Diogo Fonseca e Silva, founder of Ofício Hospitality: hotel operations leadership, restaurants, hotel openings and large teams.',
      name: 'Diogo Fonseca e Silva',
      role: 'Founder, Ofício Hospitality',
      photoAlt: 'Diogo Fonseca e Silva',
      photoMissing: 'Photo to come',
      bio: [
        'Diogo Fonseca e Silva founded Ofício Hospitality to put what he learned running hotels and restaurants from the inside at the service of owners and investors.',
        'He has long experience in senior management in luxury hospitality and knows every area of a hotel from the inside: operations, human resources, sales and marketing, revenue management, procurement and F&B. He has been general manager of different hotels and has led the opening of several, from construction and recruitment until the teams had settled in during the first months.',
        'He also has extensive restaurant experience. He owned several restaurants, ran a chain of ice-cream shops in Portugal and taught F&B cost control at a hotel school. He knows first-hand how concepts and menus are created, how dining rooms and kitchens are organised and how costs are kept under control.',
        'He holds a degree in hotel management, and completed both an MBA and a course in real estate investment appraisal at INDEG-ISCTE.',
        'He knows the side that never shows in the photographs: rotas, payroll costs, food cost, P&Ls and the relationship between operator and owner. He also builds artificial intelligence applications for hospitality, designed to take repetitive work off teams.',
        'He starts from a simple idea. Hospitality is a craft, built on well-prepared teams, clear standards and numbers that make sense.',
      ],
      linkedin: 'View LinkedIn profile',
    },

    luxury: {
      "title": "Luxury | Ofício Hospitality",
      "description": "Advisory for luxury hotels and restaurants: LQA standards, what luxury guests expect, pricing strategy and specialised sales channels.",
      "h1": "Luxury hotels and restaurants",
      "intro": "In luxury, the gap between good and excellent shows in the price a guest will pay. We work with luxury hotels and restaurants on service standards and pricing, and on reaching the people looking for exactly this kind of product.",
      "problemsTitle": "Common problems",
      "problems": [
        "LQA or Forbes scores below what the collection or affiliation requires",
        "Service that is technically correct, but does not connect with the guest",
        "Returning guests who are not recognised",
        "Prices below the value of the product, or discounts that cheapen the brand",
        "Reliance on OTAs and little presence with luxury travel advisors",
        "Teams without specific training for luxury guests"
      ],
      "lqa": {
        "id": "lqa",
        "title": "LQA standards",
        "text": [
          "LQA (Leading Quality Assurance) is the independent company that audits luxury hotels, restaurants and spas worldwide, and whose results several luxury collections require.",
          "Its assessors stay anonymously and evaluate more than 1,000 standards, from booking to departure: efficiency, cleanliness, product condition, wellness and sustainability. They also assess the team's emotional intelligence, meaning whether the guest felt recognised, listened to and well looked after."
        ],
        "howTitle": "How we help",
        "how": [
          "Gap analysis against the standards, before the audit",
          "Standards manuals for every department",
          "Team training, including emotional intelligence",
          "Internal audits and mystery guest visits",
          "Action plan after every audit",
          "Score tracking until the target is reached"
        ],
        "note": "We also prepare hotels for Forbes Travel Guide standards."
      },
      "guest": {
        "id": "cliente",
        "title": "What luxury guests expect",
        "intro": "In a luxury hotel, the bed is almost the same as in a good four-star. Guests pay the difference in attention: being called by name, never having to ask twice, nobody forgetting what they asked for last time.",
        "items": [
          {
            "t": "Recognition",
            "d": "Being addressed by name, with preferences remembered from the second visit on."
          },
          {
            "t": "Anticipation",
            "d": "Having what they need before they ask."
          },
          {
            "t": "Personalisation",
            "d": "The pillow they asked for last time is already in the room. The table is their usual one."
          },
          {
            "t": "Discretion",
            "d": "Privacy, and service that is present without being intrusive."
          },
          {
            "t": "Consistency",
            "d": "The same level at every moment and on every shift, from the phone to breakfast."
          },
          {
            "t": "Time",
            "d": "No waiting and no paperwork, on arrival or departure."
          },
          {
            "t": "Sense of place",
            "d": "Authentic experiences tied to local culture, food and wine."
          },
          {
            "t": "Human contact",
            "d": "Technology that helps, with a person always available."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Pricing strategy",
        "intro": "In luxury, price is part of the brand. A discount to fill a slow week teaches guests to wait for the next one, and recovering the rate takes far longer than dropping it.",
        "items": [
          "Prices set by perceived value and positioning, not only by the competition",
          "Rate integrity and parity across all channels",
          "Added value instead of discounts: upgrades, spa or restaurant credits, experiences",
          "A distinct price for each room and suite category, with upselling before arrival",
          "Minimum stays and restrictions on peak dates",
          "Negotiated rates for luxury travel consortia",
          "Total revenue per guest, not just occupancy: rooms, F&B, spa and experiences",
          "Tracking ADR, RevPAR and indices against the direct competitive set"
        ]
      },
      "channels": {
        "id": "canais",
        "title": "Specialised sales channels",
        "intro": "Many of these guests book through an advisor or a programme they already trust. That is where to start, before opening more channels.",
        "groups": [
          {
            "t": "Luxury travel consortia",
            "items": [
              "Virtuoso",
              "Signature Travel Network",
              "Serandipians"
            ]
          },
          {
            "t": "Luxury programmes",
            "items": [
              "American Express Fine Hotels + Resorts",
              "Partner programmes of leading agencies"
            ]
          },
          {
            "t": "Collections and affiliations",
            "items": [
              "The Leading Hotels of the World",
              "Relais & Châteaux",
              "Preferred Hotels & Resorts",
              "Small Luxury Hotels of the World"
            ]
          },
          {
            "t": "Trade shows and events",
            "items": [
              "ILTM Cannes",
              "Virtuoso Travel Week"
            ]
          },
          {
            "t": "Trusted intermediaries",
            "items": [
              "Travel designers and luxury agencies",
              "Specialist DMCs",
              "Concierges and family offices"
            ]
          },
          {
            "t": "Direct channel",
            "items": [
              "A website and booking engine that match the product",
              "CRM and pre-arrival communication",
              "A programme for returning guests"
            ]
          }
        ]
      },
      "more": {
        "id": "mais",
        "title": "Other things that make the difference",
        "items": [
          {
            "t": "Guides and awards",
            "d": "Positioning for Forbes Travel Guide, MICHELIN Keys for hotels and MICHELIN Stars for restaurants."
          },
          {
            "t": "Recruitment and training",
            "d": "Profiles, languages and presence for luxury, with the autonomy to solve problems on the spot."
          },
          {
            "t": "Guest relationships",
            "d": "Profiles and preferences recorded and used before, during and after the stay."
          },
          {
            "t": "Luxury F&B",
            "d": "The restaurant as a reputation driver, the wine list, à la carte breakfast and in-room dining."
          },
          {
            "t": "Spa and wellness",
            "d": "Offer, treatment standards and spa revenue."
          },
          {
            "t": "Credible sustainability",
            "d": "Recognised practices and certifications, which LQA also assesses."
          },
          {
            "t": "Local experiences and partners",
            "d": "Producers, winemakers, artisans and guides who give the hotel a sense of place."
          },
          {
            "t": "Joining a collection",
            "d": "Choosing the right collection and preparing the application."
          }
        ]
      }
    },

    contact: {
      title: 'Contact | Ofício Hospitality',
      description: 'Talk to us by phone, WhatsApp or email about your hotel or restaurant project.',
      h1: 'Let’s talk about your project',
      intro: 'Use whichever is easiest for you. We reply to every enquiry personally.',
      channels: {
        phone: { title: 'Phone', text: 'To speak to us directly.', action: 'Call' },
        whatsapp: { title: 'WhatsApp', text: 'For a quick question or to arrange a visit.', action: 'Open chat' },
        email: { title: 'Email', text: 'To send documents or a longer description.', action: 'Write an email' },
      },
      whatsappMessage: 'Hello, I would like to talk about a project.',
      form: {
        title: 'Send a message',
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        optional: 'optional',
        type: 'Project type',
        types: ['Hotel', 'Restaurant', 'Other'],
        stage: 'Project stage',
        stages: ['Idea or study', 'Under construction or pre-opening', 'Operating'],
        message: 'Message',
        messageHelp: 'Location, size and what you would like to solve.',
        consent: 'I agree that my details may be used to reply to this request, as described in the',
        consentLink: 'privacy policy',
        submit: 'Send message',
        sending: 'Sending...',
        success: 'Message sent. Thank you, we will reply shortly.',
        mailtoNote: 'Your email app has opened with the message filled in. Just press send.',
        error: 'The message could not be sent. Please try again, or use email or WhatsApp.',
        required: 'This field is required.',
        invalidEmail: 'Please enter a valid email.',
        consentRequired: 'Please agree so that we can reply.',
        subject: 'New enquiry from the website',
      },
    },

    privacy: {
      title: 'Privacy policy | Ofício Hospitality',
      description: 'How Ofício Hospitality handles personal data sent through this website.',
      h1: 'Privacy policy',
      updated: 'Last updated: November 2026',
      sections: [
        { h: 'Data controller', p: ['{company}'] },
        { h: 'What we collect', p: ['Only the details you send through the contact form, by email or on WhatsApp: name, email, phone (optional) and your message.'] },
        { h: 'How we use it', p: ['To reply to your request and, where relevant, prepare a proposal. The legal basis is your consent and steps taken at your request before entering into a contract.'] },
        { h: 'How long we keep it', p: ['For as long as the conversation lasts and, if no business relationship follows, for no more than 24 months.'] },
        { h: 'Who we share it with', p: ['We do not sell or pass on data to third parties. Form submissions may go through an email service provider acting on our behalf.'] },
        { h: 'Your rights', p: ['You can ask to access, correct, delete or restrict your data, and withdraw consent at any time, by writing to {email}. You can also complain to the Portuguese data protection authority, CNPD (www.cnpd.pt).'] },
        { h: 'Cookies', p: ['This site uses no advertising or analytics cookies. Fonts are hosted on the site itself.'] },
      ],
    },
  },
};

// O serviço de luxo usa a introdução e os problemas da página de luxo, para não repetir texto.
for (const l of ['pt', 'en']) {
  const it = content[l].services.items.find((i) => i.id === 'luxo');
  it.intro = content[l].luxury.intro;
  it.problems = content[l].luxury.problems;
}
