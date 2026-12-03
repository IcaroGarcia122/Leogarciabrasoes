export interface CoatOfArmsWork {
  id: string;
  title: string;
  familyName: string;
  image: string;
  technique: string;
  frame: string;
  origin: string;
  description: string;
  featured?: boolean;
}

export const WHATSAPP_BASE = 'https://wa.me/5500000000000';
export const INSTAGRAM_URL = 'https://www.instagram.com/leogarciabrasoes/';

export function buildWhatsAppUrl(surname?: string, notes?: string): string {
  const baseMessage = surname?.trim()
    ? `Olá, Léo Garcia! Gostaria de solicitar a pesquisa heráldica e um orçamento para o brasão da família ${surname.trim()}.${notes?.trim() ? ` Observações: ${notes.trim()}` : ''}`
    : 'Olá, Léo Garcia! Gostaria de saber mais sobre a pesquisa heráldica e encomendar um brasão de família em couro.';

  return `${WHATSAPP_BASE}?text=${encodeURIComponent(baseMessage)}`;
}

export const WORKS_COLLECTION: CoatOfArmsWork[] = [
  {
    id: 'abdallah',
    title: 'Brasão da Família Abdallah',
    familyName: 'Abdallah',
    image: encodeURI('/assets/aistudio/Brasão Abdallah em Moldura Dourada (1).png'),
    technique: 'Pirogravura e policromia sobre couro legítimo',
    frame: 'Moldura barroca talhada em dourado envelhecido',
    origin: 'Tradição Oriental & Heráldica Clássica',
    description:
      'Escudo em goles com banda de prata carregada de flor central, elmo voltado, paquifes acantáceos e listel inferior gravados artesanalmente em couro.',
    featured: true,
  },
  {
    id: 'bortoletto',
    title: 'Brasão da Família Bortoletto',
    familyName: 'Bortoletto',
    image: encodeURI('/assets/aistudio/Brasão Bortoletto em Moldura Barroca Dourada.png'),
    technique: 'Pirogravura pura em couro sem tintas',
    frame: 'Moldura barroca ornada em folha de ouro',
    origin: 'Linhagem Italiana',
    description:
      'Armas familiares com leão rampante sob três flores-de-lis em chefe, elmo de cavaleiro, paquifes entalhados pelo calor e listel clássico.',
  },
  {
    id: 'fernandes',
    title: 'Brasão da Família Fernandes',
    familyName: 'Fernandes',
    image: encodeURI('/assets/aistudio/Brasão Fernandes em Moldura Barroca Dourada.png'),
    technique: 'Pirogravura artesanal e acabamento clássico em couro',
    frame: 'Moldura barroca dourada com detalhes em alto-relevo',
    origin: 'Linhagem Ibérica',
    description:
      'Escudo esquartelado reunindo águia bicéfala, castelo torreado, quinas e vieiras, coroado por elmo emplumado e paquifes dourados.',
  },
  {
    id: 'guerra',
    title: 'Brasão da Família Guerra',
    familyName: 'Guerra',
    image: encodeURI('/assets/aistudio/Brasão Guerra em Moldura Barroca Dourada.png'),
    technique: 'Pirogravura artesanal de precisão em couro legítimo',
    frame: 'Moldura barroca dourada entalhada',
    origin: 'Linhagem Ibérica',
    description:
      'Torre flamejante em campo escuro circundada pela divisa tradicional em bordadura, encimada por elmo emplumado e paquifes clássicos.',
  },
  {
    id: 'rech',
    title: 'Brasão da Família Rech',
    familyName: 'Rech',
    image: encodeURI('/assets/aistudio/Brasão Rech em Moldura Dourada Ornada.png'),
    technique: 'Pirogravura e sombreado térmico sobre couro selecionado',
    frame: 'Moldura dourada ornada com friso clássico',
    origin: 'Tradição Europeia',
    description:
      'Escudo cortado em goles e sable com duas rosas heráldicas, elmo gradeado, paquifes acantáceos e listel em caligrafia gótica.',
  },
  {
    id: 'franco',
    title: 'Brasão da Família Franco',
    familyName: 'Franco',
    image: encodeURI('/assets/aistudio/moldura_nova_com_brasao_franco.png'),
    technique: 'Pirogravura artesanal em couro legítimo',
    frame: 'Moldura barroca dourada trabalhada',
    origin: 'Linhagem Franco-Ibérica',
    description:
      'Castelo erguido sobre rochedo acima das ondas em campo de goles, acompanhado de elmo gradeado, plumas e paquifes em relevo natural.',
  },
];
