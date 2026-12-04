export interface AtelierPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface FamilyTestimonial {
  id: string;
  familyName: string;
  lineage: string;
  previewVideoSrc: string;
  videoLocalSrc: string;
  videoFallbackSrc: string;
  posterSrc: string;
  caption: string;
  clientAttribution: string;
  deliveryLabel: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const ATELIER_INFO = {
  brandName: 'Léo Garcia Brasões',
  artistName: 'Léo Garcia',
  experience: 'Mais de 25 anos na arte heráldica',
  location: 'Ateliê Léo Garcia · Brasil',
  serviceCoverage: 'Envio segurado para todo o Brasil e exterior',
  serviceHours: 'Segunda a Sexta · 09h às 18h',
  email: 'contato@leogarciabrasoes.com.br',
  instagramHandle: '@leogarciabrasoes',
  whatsappLabel: 'Atendimento oficial via WhatsApp',
  whatsappDisplay: '+55 42 92001-0061',
  cnpj: '', // Preencha com seu CNPJ oficial se desejar exibir no rodapé
};

// Substitua ou adicione novas fotos reais do seu ateliê aqui (coloque os arquivos em public/assets/works/)
export const ATELIER_GALLERY_PHOTOS: AtelierPhoto[] = [
  {
    id: 'atelier-salao',
    src: '/assets/works/cta-atelier-fundo.png',
    title: 'Ambiente de Exposição do Ateliê',
    caption:
      'Obras emolduradas em cavaletes, esfera armilar e acervo de pesquisa em iluminação âmbar.',
    aspect: 'landscape',
  },
  {
    id: 'atelier-livros',
    src: '/assets/works/livros-heraldica-detalhe.png',
    title: 'Biblioteca de Pesquisa Heráldica',
    caption:
      'Obras de referência utilizadas para localizar o primeiro brasão concedido a cada sobrenome.',
    aspect: 'square',
  },
  {
    id: 'atelier-pirogravura',
    src: '/assets/works/detalhe-pirogravura-couro.png',
    title: 'Pirogravura Artesanal em Couro',
    caption:
      'Traço manual sem tintas: luz, sombra e relevo obtidos exclusivamente pelo calor sobre o couro.',
    aspect: 'portrait',
  },
  {
    id: 'atelier-peca-mesa',
    src: '/assets/works/hero-atelier-familia.png',
    title: 'Obra Finalizada e Emoldurada',
    caption:
      'Acabamento clássico com moldura dourada entalhada e assinatura do artista.',
    aspect: 'square',
  },
];

export const SOCIAL_PROOF_ITEMS: FamilyTestimonial[] = [
  {
    id: 'depoimento-elias',
    familyName: 'Família Elias',
    lineage: 'Brasão Emoldurado em Ambiente Profissional',
    previewVideoSrc: '/assets/optimized/videos/social-proof-1-preview.mp4',
    videoLocalSrc: '/assets/optimized/videos/social-proof-1-full.mp4',
    videoFallbackSrc: 'https://i.imgur.com/EGfIM2n.mp4',
    posterSrc: '/assets/optimized/social-proof-1-poster.webp',
    caption:
      'Depoimento em vídeo ao lado do brasão da família Elias já emoldurado e instalado na parede.',
    clientAttribution: 'Depoimento em vídeo · Obra entregue',
    deliveryLabel: 'Pirogravura em couro com moldura clássica dourada',
  },
  {
    id: 'depoimento-acervo',
    familyName: 'Coleção Particular',
    lineage: 'Relato de Cliente · Biblioteca Privada',
    previewVideoSrc: '/assets/optimized/videos/social-proof-2-preview.mp4',
    videoLocalSrc: '/assets/optimized/videos/social-proof-2-full.mp4',
    videoFallbackSrc: 'https://i.imgur.com/cLy3ItA.mp4',
    posterSrc: '/assets/optimized/social-proof-2-poster.webp',
    caption:
      'Relato em vídeo sobre a pesquisa heráldica e o significado da peça recebida pelo ateliê.',
    clientAttribution: 'Depoimento em vídeo · Cliente do ateliê',
    deliveryLabel: 'Pesquisa heráldica e execução artesanal exclusiva',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'pesquisa-sobrenome',
    question: 'Como funciona a pesquisa heráldica do meu sobrenome?',
    answer:
      'Ao informar o sobrenome da sua família pelo WhatsApp, Léo Garcia realiza uma busca documental em tratados heráldicos e armoriais históricos para localizar o primeiro brasão concedido originalmente à linhagem do seu sobrenome.',
  },
  {
    id: 'dois-sobrenomes',
    question: 'Posso unir dois sobrenomes (como casal ou pai e mãe) na mesma obra?',
    answer:
      'Sim. Seguindo as regras clássicas da heráldica de aliança e esquartelamento, é possível compor um brasão exclusivo reunindo dois ou mais sobrenomes familiares em um mesmo escudo.',
  },
  {
    id: 'tecnica-durabilidade',
    question: 'O brasão é realmente feito à mão sem tintas? Qual é a durabilidade?',
    answer:
      'Sim. A gravação é feita artesanalmente por pirogravura diretamente sobre o couro legítimo selecionado, criando os contrastes e sombreados pelo calor, sem uso de tintas ou impressões. O couro tratado e protegido na moldura atravessa gerações mantendo o aspecto nobre.',
  },
  {
    id: 'prazo-producao',
    question: 'Qual é o prazo médio de pesquisa, produção e entrega?',
    answer:
      'Como cada peça é pesquisada e gravada manualmente sob encomenda, o prazo varia conforme a complexidade do escudo e a fila do ateliê. Ao solicitar pelo WhatsApp, você recebe a estimativa exata de produção e envio para sua região.',
  },
  {
    id: 'envio-brasil-exterior',
    question: 'Vocês enviam a obra já emoldurada para todo o Brasil e exterior?',
    answer:
      'Sim. Todas as obras seguem emolduradas com proteção reforçada específica para quadros de arte e código de rastreamento, garantindo que o brasão chegue intacto ao seu endereço.',
  },
  {
    id: 'registro-historico',
    question: 'Recebo também as informações sobre o significado do brasão?',
    answer:
      'Sim. Junto ao atendimento e à entrega da obra, são apresentados o histórico de origem do sobrenome e o significado heráldico dos elementos, esmaltes e símbolos que compõem o escudo da sua família.',
  },
];
