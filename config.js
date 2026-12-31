/* =====================================================================
   VIVENDO DE QUILLING — ARQUIVO ÚNICO DE CONFIGURAÇÃO
   ---------------------------------------------------------------------
   Edite SOMENTE este arquivo para trocar textos, preços, imagens,
   links de checkout, dados da instrutora, depoimentos e políticas.
   ===================================================================== */

/* Atalho para imagens: gera a versão grande e a versão leve (-sm). */
function FOTO(nome, alt, ilustrativa) {
  return {
    src: "assets/img/" + nome + ".jpg",
    sm: "assets/img/" + nome + "-sm.jpg",
    alt: alt || "",
    ilustrativa: ilustrativa !== false, // true = exibe o aviso "Imagem ilustrativa"
  };
}

window.SITE = {
  modo: "publicado", // "rascunho" | "publicado"

  /* ------------------------------------------------------------------ */
  produto: {
    nome: "Vivendo de Quilling",
    complemento: "A Arte de Transformar Papel em Renda Extra",
    tecnica: "Quilling",
  },

  seo: {
    titulo: "Vivendo de Quilling | A Arte de Transformar Papel em Renda Extra",
    descricao:
      "Descubra como transformar simples tirinhas de papel em peças encantadoras e criar uma nova possibilidade de renda extra trabalhando de casa, mesmo sem saber desenhar ou ter experiência com artesanato.",
    urlCanonica: "",
    imagemCompartilhamento: "assets/img/hero-artesa.png",
    idioma: "pt-BR",
  },

  /* ---------- DADOS REAIS (preencha — nada aqui é inventado) -------- */
  responsavel: {
    nome: "",
    documento: "",
    endereco: "",
  },
  suporte: {
    email: "",
    whatsapp: "",
    horario: "",
  },
  plataforma: {
    nome: "",
    formaAcesso: "",
    prazoLiberacao: "",
    prazoAcesso: "",
  },
  pagamento: {
    metodos: "",
    parcelamento: "",
  },
  garantia: {
    diasArrependimento: 7,
    comoSolicitar: "",
    prazoEstorno: "",
    garantiaAdicional: "",
  },
  politicas: {
    usoComercialMoldes: "",
    dataAtualizacao: "",
  },

  /* Meta Pixel */
  metaPixel: {
    id: "1018255581167680",
    exigirConsentimento: false,
  },

  /* ================================================================== */
  /* 1. PRIMEIRA DOBRA                                                   */
  /* ================================================================== */
  hero: {
    selo: "Vivendo de Quilling — A Arte de Transformar Papel em Renda Extra",
    titulo:
      "Conheça o Quilling, a Arte de Transformar Simples Tirinhas de Papel em Peças de [[rosa]]Encher os Olhos![[/rosa]]",
    subtitulo:
      "Aprenda a criar peças encantadoras e gerar renda extra em casa, mesmo sem experiência.",
    subtitulo2:
      "Uma técnica leve, relaxante e de baixo investimento inicial para você criar flores, borboletas, mandalas e quadros tridimensionais com as próprias mãos.",
    selos: [
      "Baixo investimento inicial",
      "Relaxante e fácil de aprender",
      "Produza no conforto de casa",
    ],
    imagem: { src: "assets/img/hero-artesa.png", sm: "assets/img/hero-artesa-sm.png", alt: "Artesã brasileira sorridente em seu ateliê em casa criando peças de Quilling", ilustrativa: false },
    imagemDetalhe: FOTO("hero-detail", "Detalhe macro de espirais de papel coloridas formando um pavão e flores em Quilling 3D"),
    cartaoFlutuante: "Espirais de papel que encantam em cada detalhe",
    botao: "QUERO APRENDER QUILLING",
    microcopy: "Comece hoje mesmo no seu ritmo, sem sair de casa.",
  },

  /* 2. FAIXA DE BENEFÍCIOS */
  beneficios: [
    { icone: "flor", texto: "Técnica relaxante e terapêutica" },
    { icone: "espiral", texto: "Baixo investimento em materiais" },
    { icone: "casa", texto: "Produza no conforto de casa" },
    { icone: "moedas", texto: "Possibilidade de renda extra" },
  ],

  /* 3. GALERIA */
  galeria: {
    titulo: "Peças que Encantam em [[rosa]]Cada Espiral de Papel![[/rosa]] 🌸",
    subtitulo:
      "Pavões, borboletas, flores 3D, mandalas e quadros feitos com tirinhas de papel.",
    itens: [
      { titulo: "Borboleta em Espirais 3D", imagem: FOTO("gal-1", "Borboleta tridimensional em Quilling feita com espirais de papel em rosa antigo, dourado e verde sálvia"), ensinadoNoCurso: false },
      { titulo: "Jardim de Flores em Relevo", imagem: FOTO("gal-2", "Quadro caixa alta com rosas e margaridas tridimensionais em Quilling"), ensinadoNoCurso: false },
      { titulo: "Mandala de Papel Colorida", imagem: FOTO("gal-3", "Mandala simétrica em Quilling com espirais de papel em tons pastéis e dourado"), ensinadoNoCurso: false },
      { titulo: "Quadro Personalizado Floral", imagem: FOTO("gal-4", "Quadro personalizado em Quilling com flores, borboletas e iniciais em relevo"), ensinadoNoCurso: false },
      { titulo: "Pavão Colorido em Quilling", imagem: FOTO("antes-depois-3-final", "Quadro de pavão colorido em Quilling com espirais de papel detalhadas na cauda"), ensinadoNoCurso: false },
      { titulo: "Coleção para Presentear e Vender", imagem: FOTO("renda-colecao", "Coleção de peças finalizadas em Quilling: quadros florais, cartões e mandalas"), ensinadoNoCurso: false },
    ],
  },

  /* 4. SEU ATELIÊ EM CASA */
  atelie: {
    eyebrow: "Seu Ateliê em Casa 🌸",
    titulo:
      "Transforme um Cantinho da Sua Casa em um [[vinho]]Ateliê de Quilling Acolhedor![[/vinho]]",
    paragrafos: [
      "Com tirinhas de papel coloridas, um enrolador simples e cola, a mesa da sua casa se transforma em um espaço de paz e criação.",
      "Enquanto você enrola cada espiral, a mente relaxa e você cria peças lindas para decorar, presentear ou vender.",
    ],
    destaque: "Uma arte delicada que acolhe a mente, realiza o coração e valoriza o seu tempo.",
    imagem: { src: "assets/img/atelie-artesa.png", sm: "assets/img/atelie-artesa-sm.png", alt: "Cantinho criativo em casa com quadros de Quilling na parede e tirinhas de papel organizadas na mesa", ilustrativa: true },
    botao: "QUERO APRENDER QUILLING",
  },

  /* 4.1 CARROSSEL: ATELIÊ EM DETALHES */
  mosaicoAtelie: {
    eyebrow: "",
    titulo: "O Orgulho de Criar com as [[rosa]]Próprias Mãos![[/rosa]] 🦋",
    subtitulo: "Inspire-se com a beleza das espirais de papel ganhando vida em cada peça.",
    itens: [
      { imagem: FOTO("carrossel-atelie-1", "Peça artesanal de Quilling feita à mão", false) },
      { imagem: FOTO("carrossel-atelie-2", "Detalhes em espirais de papel coloridas", false) },
      { imagem: FOTO("carrossel-atelie-3", "Quadro tridimensional de Quilling", false) },
      { imagem: FOTO("carrossel-atelie-4", "Flores e borboletas em Quilling", false) },
      { imagem: FOTO("carrossel-atelie-5", "Obra de arte finalizada em Quilling", false) },
    ],
  },

  /* 5. COMO FUNCIONA A TÉCNICA */
  etapas: {
    titulo: "Das primeiras tirinhas à sua [[rosa]]primeira obra de arte![[/rosa]]",
    itens: [
      { titulo: "Tirinhas de papel", texto: "Conheça os tipos de papel, gramaturas, o enrolador de Quilling e a cola ideal para começar gastando muito pouco.", imagem: FOTO("antes-depois-1-materiais", "Tirinhas de papel coloridas, enrolador de Quilling, cola e pinça sobre mesa clara") },
      { titulo: "Espirais modeladas", texto: "Aprenda a enrolar círculos fechados, espirais soltas, gotas, folhas e pétalas com os dedos de forma simples.", imagem: FOTO("antes-depois-2-processo", "Mãos modelando espirais de papel coloridas em formato de gota e folha") },
      { titulo: "Montagem tridimensional", texto: "Combine as espirais modeladas para dar vida a flores, borboletas, pavões e mandalas cheias de profundidade.", imagem: FOTO("hero-detail", "Detalhe de montagem tridimensional em Quilling com espirais de papel") },
      { titulo: "Obra de arte finalizada", texto: "Aprenda a colar na base, proteger sua peça, emoldurar e preparar um acabamento profissional para encantar ou vender.", imagem: FOTO("antes-depois-3-final", "Quadro finalizado de pavão em Quilling pronto para decorar ou vender") },
    ],
    video: { tipo: "", url: "", capa: "" },
  },

  /* 6. ANTES E DEPOIS (TRANSFORMAÇÃO) */
  antesDepois: {
    titulo: "Veja a transformação: de [[rosa]]tirinhas de papel à obra de arte![[/rosa]]",
    fotosReais: true,
    itens: [
      { rotulo: "1. Tirinhas de papel", legenda: "Tirinhas de papel coloridas, enrolador e cola simples", imagem: FOTO("antes-depois-1-materiais", "Tirinhas de papel para Quilling, enrolador, pinça e cola") },
      { rotulo: "2. Espirais modeladas", legenda: "Espirais modeladas à mão em gotas, pétalas e círculos", imagem: FOTO("antes-depois-2-processo", "Mãos modelando espirais de papel coloridas para Quilling") },
      { rotulo: "3. Obra de arte finalizada", legenda: "Obra de arte finalizada, emoldurada e cheia de relevo", imagem: FOTO("antes-depois-3-final", "Quadro finalizado de pavão colorido em Quilling") },
    ],
    frase: "Tirinhas de papel → Espirais modeladas → Obra de arte finalizada. Cada detalhe nasce com calma e orientação passo a passo.",
    botao: "QUERO APRENDER QUILLING",
  },

  /* 6.1 MENSAGENS */
  mensagensAlunas: {
    titulo: "",
    subtitulo: "",
    itens: []
  },

  /* 7. INSTRUTORA */
  instrutora: {
    titulo: "",
    autorizado: false,
    nome: "",
    foto: null,
    historia: [],
    experiencia: [],
    fotosPecas: [],
    mensagem: "",
    instagram: "",
  },

  /* 8. MÓDULOS */
  modulos: {
    eyebrow: "O que você vai aprender",
    titulo: "Aprenda Quilling [[vinho]]Passo a Passo do Zero![[/vinho]] 🦋",
    subtitulo: "Aulas organizadas com carinho para você evoluir no seu ritmo, mesmo sem nunca ter feito artesanato.",
    itens: [
      { icone: "livro", titulo: "Materiais e primeiros passos", aulas: ["Conhecendo o Quilling e seus materiais", "Tipos de papel, larguras e gramaturas", "Enrolador, pinça, cola e base de trabalho", "Como preparar seu cantinho em casa"], produzido: true },
      { icone: "espiral", titulo: "Segredos das espirais", aulas: ["Círculo fechado e espiral solta", "Gota, olho, folha e pétala", "Coração, meia-lua e formas abertas", "Padronização de tamanho e firmeza"], produzido: true },
      { icone: "flor", titulo: "Flores e jardins de papel", aulas: ["Margaridas, rosas e girassóis 3D", "Folhagens e galhos delicados", "Composição de buquês em relevo", "Harmonia de cores suaves e vibrantes"], produzido: true },
      { icone: "borboleta", titulo: "Animais e borboletas", aulas: ["Borboletas tridimensionais coloridas", "Pavões com cauda em espirais", "Pássaros e pequenos animais", "Camadas para dar movimento e volume"], produzido: true },
      { icone: "quadro", titulo: "Quadros personalizados", aulas: ["Nomes e iniciais decoradas", "Mandalas simétricas passo a passo", "Quadros para maternidade e família", "Cartões e lembrancinhas afetivas"], produzido: true },
      { icone: "tesoura", titulo: "Acabamento profissional", aulas: ["Colagem limpa sem manchas", "Proteção e impermeabilização da peça", "Escolha da moldura e caixa alta", "Embalagem segura para entrega"], produzido: true },
      { icone: "camera", titulo: "Como vender suas peças", aulas: ["Fotografia bonita usando o celular", "Como calcular custos e definir preços", "Divulgação acolhedora no WhatsApp", "Atendimento para encomendas personalizadas"], produzido: true },
    ],
  },

  /* 9. BÔNUS */
  bonus: {
    titulo: "Bônus Especiais para [[rosa]]Acelerar Suas Criações![[/rosa]]",
    subtitulo: "Materiais práticos inclusos no plano completo para você ter moldes, projetos e apoio na hora de vender.",
    itens: [
      {
        titulo: "Quilling Gastando Pouco",
        descricao: "Aprenda a escolher papéis, colas e ferramentas econômicas para começar sem gastar muito.",
        imagem: {
          src: "assets/img/bonus-livro-1.png",
          sm: "assets/img/bonus-livro-1-sm.png",
          alt: "Quilling Gastando Pouco"
        },
        capa: "vinho",
        icone: "moedas",
        planos: ["completo"],
        pronto: true
      },
      {
        titulo: "Segredo das Cores Perfeitas",
        descricao: "Combinações harmônicas de cores para deixar suas flores, borboletas e quadros ainda mais encantadores.",
        imagem: {
          src: "assets/img/bonus-livro-2.png",
          sm: "assets/img/bonus-livro-2-sm.png",
          alt: "Segredo das Cores Perfeitas"
        },
        capa: "rosa",
        icone: "flor",
        planos: ["completo"],
        pronto: true
      },
      {
        titulo: "Calculadora de Precificação",
        descricao: "Planilha simples para somar papel, cola, moldura e seu tempo, definindo um preço justo para suas peças.",
        imagem: {
          src: "assets/img/bonus-livro-3.png",
          sm: "assets/img/bonus-livro-3-sm.png",
          alt: "Calculadora de Precificação"
        },
        capa: "lavanda",
        icone: "calculadora",
        planos: ["completo"],
        pronto: true
      },
      {
        titulo: "Guia de Vendas pelo WhatsApp",
        descricao: "Dicas práticas de como apresentar suas fotos, responder clientes com carinho e fechar encomendas.",
        imagem: {
          src: "assets/img/bonus-livro-4.png",
          sm: "assets/img/bonus-livro-4-sm.png",
          alt: "Guia de Vendas pelo WhatsApp"
        },
        capa: "creme",
        icone: "camera",
        planos: ["completo"],
        pronto: true
      },
    ],
  },

  /* 10. DEPOIMENTOS — somente reais e autorizados */
  depoimentos: {
    titulo: "",
    itens: [],
  },

  /* 11. OBJEÇÕES */
  objecoes: {
    titulo: "Mas será que [[vinho]]eu consigo aprender Quilling?[[/vinho]]",
    itens: [
      { icone: "lapis", titulo: "Não sei desenhar", texto: "Você não precisa saber desenhar! Os moldes e as espirais prontas guiam cada forma com facilidade." },
      { icone: "flor", titulo: "Nunca fiz artesanato", texto: "As aulas começam do zero absoluto, mostrando como segurar o enrolador e modelar cada tirinha de papel." },
      { icone: "moedas", titulo: "Tenho pouco para investir", texto: "O Quilling é uma das técnicas mais econômicas: com papel, cola e um enrolador simples você já começa." },
      { icone: "casa", titulo: "Quero fazer no meu tempo", texto: "Você assiste de casa, no celular ou computador, pausando e repetindo quantas vezes precisar." },
    ],
  },

  /* 12. RENDA EXTRA — sem promessas de ganhos */
  renda: {
    titulo: "Transforme seu tempo livre em [[rosa]]realização pessoal e renda extra[[/rosa]]",
    paragrafos: [
      "Além de ser um momento só seu para relaxar e aliviar a mente, o Quilling permite criar quadros personalizados, lembrancinhas e cartões que encantam à primeira vista.",
      "Por serem peças leves, delicadas e cheias de significado, muitas pessoas procuram quadros com nomes, flores e borboletas para presentear em aniversários, nascimentos e datas especiais.",
      "Com os moldes, os projetos e a calculadora de precificação, você aprende a organizar seus custos e apresentar seu trabalho com confiança.",
    ],
    beneficios: [
      "Baixo investimento inicial em papel e ferramentas.",
      "Peças leves, fáceis de guardar e enviar.",
      "Ideal para produzir na mesa da sala ou cozinha.",
      "Apoio prático para precificar e divulgar no WhatsApp.",
    ],
    aviso: "Resultados financeiros dependem de prática, dedicação, qualidade das peças e divulgação. Não há garantia de ganhos.",
    imagem: FOTO("renda-colecao", "Coleção de quadros florais, borboletas e mandalas em Quilling prontos para presentear ou vender"),
  },

  /* 13. PLANOS */
  planos: {
    titulo: "Escolha o seu plano e [[rosa]]comece hoje mesmo[[/rosa]]",
    subtitulo: "Dois caminhos acessíveis para você dar o primeiro passo no Quilling.",
    itens: [
      {
        id: "essencial",
        rotulo: "Plano Essencial",
        nome: "Vivendo de Quilling Essencial",
        preco: 10.0,
        descricao: "Ideal para quem quer conhecer a técnica e fazer as primeiras espirais.",
        inclui: [
          "Apostila digital ilustrada",
          "Acesso imediato após a compra",
          "Garantia de 7 dias",
          "Suporte 24h no WhatsApp",
          "Passo a passo para iniciantes"
        ],
        botao: "QUERO O PLANO ESSENCIAL",
        checkoutUrl: "https://pay.cakto.com.br/5ujvg96",
        materiaisProntos: true,
        destaque: false,
      },
      {
        id: "completo",
        rotulo: "Opção Recomendada",
        nome: "Vivendo de Quilling Completo",
        preco: 35.9,
        descricao: "Tudo o que você precisa para dominar flores, animais, quadros e vendas.",
        inclui: [
          "Projetos passo a passo",
          "Guia de Materiais e Ferramentas",
          "Apostila ilustrada",
          "+100 Moldes para imprimir",
          "Quilling Gastando Pouco",
          "Segredo das Cores Perfeitas",
          "Calculadora de Precificação",
          "Guia de Vendas pelo WhatsApp"
        ],
        botao: "QUERO O PLANO COMPLETO",
        checkoutUrl: "https://pay.cakto.com.br/nyib7w7_1515557",
        materiaisProntos: true,
        destaque: true,
        faixa: "Recomendado — Acesso Completo + Todos os Bônus",
      },
    ],
    comparativo: [
      { item: "Materiais e primeiros passos", essencial: true, completo: true },
      { item: "Segredos das espirais", essencial: true, completo: true },
      { item: "Guia de fornecedores e materiais", essencial: true, completo: true },
      { item: "Flores e jardins de papel", essencial: false, completo: true },
      { item: "Animais e borboletas", essencial: false, completo: true },
      { item: "Quadros personalizados", essencial: false, completo: true },
      { item: "Acabamento profissional", essencial: false, completo: true },
      { item: "Como vender suas peças", essencial: false, completo: true },
      { item: "Biblioteca com 300 moldes de Quilling", essencial: false, completo: true },
      { item: "50 projetos de peças para vender", essencial: false, completo: true },
      { item: "Calculadora de precificação", essencial: false, completo: true },
      { item: "Guia de vendas pelo WhatsApp", essencial: false, completo: true },
    ],
  },

  /* 14. GARANTIA E SEGURANÇA */
  seguranca: {
    titulo: "Aprenda com [[rosa]]tranquilidade e garantia de 7 dias[[/rosa]]",
    textoLegal:
      "Você tem 7 dias de garantia incondicional. Se não gostar, devolvemos 100% do seu dinheiro, sem burocracia.",
    cartoes: [
      { icone: "escudo", titulo: "Garantia de 7 dias", texto: "Experimente as aulas com calma. Se não gostar, devolvemos seu dinheiro integralmente em até 7 dias." },
      { icone: "cartao", titulo: "Pagamento seguro", texto: "Compra protegida com acesso rápido após a confirmação do pagamento." },
      { icone: "play", titulo: "Acesso imediato", texto: "Receba os dados de acesso diretamente no seu e-mail para começar quando quiser." },
      { icone: "email", titulo: "Suporte acolhedor", texto: "Dúvidas sobre o acesso ou as aulas? Nossa equipe orienta você com atenção." },
    ],
  },

  /* 15. ENTREGA DIGITAL */
  entrega: {
    titulo: "Aprenda no seu ritmo, [[vinho]]no celular ou computador![[/vinho]]",
    texto:
      "Após a confirmação do pagamento, você recebe o acesso ao treinamento por e-mail para assistir às aulas e baixar os moldes de onde estiver.",
    recursos: ["Aulas passo a passo", "300 moldes para imprimir", "50 projetos práticos", "Calculadora de precificação", "Acesso no celular ou computador"],
  },

  /* 16. PERGUNTAS FREQUENTES */
  faq: {
    titulo: "Perguntas [[rosa]]frequentes[[/rosa]]",
    itens: [
      { p: "O que é o Quilling?", r: "É uma arte artesanal delicada que utiliza tirinhas de papel enroladas e modeladas à mão para criar flores, borboletas, pavões, mandalas e quadros tridimensionais cheios de relevo." },
      { p: "Preciso saber desenhar ou ter experiência com artesanato?", r: "Não! Você não precisa saber desenhar. O treinamento ensina desde como segurar o enrolador até a montagem completa, e você ainda conta com moldes prontos para guiar suas peças." },
      { p: "Os materiais são caros ou difíceis de encontrar?", r: "Não. O Quilling tem um dos menores investimentos iniciais do artesanato. Você precisa basicamente de tirinhas de papel, cola branca e um enrolador simples. No Guia de Fornecedores mostramos onde comprar." },
      { p: "Consigo acompanhar as aulas pelo celular?", r: "Sim! Você pode assistir pelo celular, tablet ou computador, no seu ritmo, pausando e revendo sempre que quiser." },
      { p: "Qual a diferença entre o Plano Essencial e o Plano Completo?", r: "O Plano Essencial (R$ 10,00) traz os primeiros passos, os segredos das espirais e o guia de materiais. O Plano Completo (R$ 35,90) inclui todos os 7 módulos (flores, animais, quadros personalizados, acabamento e vendas) mais todos os 5 bônus." },
      { p: "Posso fazer as peças para vender?", r: "Sim! Todas as peças que você produzir com os moldes e técnicas do curso podem ser usadas para decorar, presentear ou vender sob encomenda. Resultados financeiros dependem de prática, qualidade e divulgação." },
      { p: "Como funciona a garantia de 7 dias?", r: "Você tem 7 dias corridos após a compra para testar o conteúdo. Se não ficar satisfeita por qualquer motivo, pode solicitar o reembolso integral." },
      { p: "Como recebo o acesso após a compra?", r: "Assim que o pagamento é confirmado, você recebe um e-mail com o link e as instruções para acessar todas as aulas e materiais." },
    ],
  },
  entregaFormato: "Sim. As aulas são em vídeo passo a passo, acompanhadas de moldes e guias em PDF.",

  /* 17. CHAMADA FINAL */
  ctaFinal: {
    titulo: "Sua primeira obra de arte começa com uma [[ouro]]simples tirinha de papel![[/ouro]]",
    subtitulo: "Permita-se viver momentos de paz, criatividade e realização pessoal criando peças encantadoras em Quilling.",
    botao: "QUERO APRENDER QUILLING",
    imagem: FOTO("cta-final", "Mulher madura sorridente segurando quadro colorido de flores e borboletas em Quilling feito à mão"),
  },

  /* 18. RODAPÉ */
  rodape: {
    avisoResultados:
      "As imagens apresentadas ilustram possibilidades da técnica de Quilling. Os resultados individuais dependem da prática e dedicação de cada pessoa. Nenhuma informação desta página representa promessa de renda.",
    avisoMeta:
      "Este site não é afiliado ao Facebook, Instagram ou à Meta Platforms, Inc.",
  },
};
