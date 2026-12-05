export const WHATSAPP_NUMBER = "5583988036996";
export const WHATSAPP_DISPLAY = "(83) 98803-6996";
export const INSTAGRAM_HANDLE = "@janainacosta.estetica";
export const INSTAGRAM_URL = "https://www.instagram.com/janainacosta.estetica/";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  avaliacao:
    "Olá, Dra. Janaina! Gostaria de agendar minha avaliação personalizada.",
  sobre:
    "Olá, Dra. Janaina! Vi o seu site e gostaria de conversar sobre um protocolo para mim.",
  procedimentoIdeal:
    "Olá, Dra. Janaina! Gostaria de saber qual protocolo é o ideal para o meu objetivo.",
  listaVip:
    "Olá, Dra. Janaina! Quero entrar para a Lista VIP Janaina Costa.",
  natal:
    "Olá, Dra. Janaina! Gostaria de agendar um horário na unidade de Natal (Clínica Depilla, Capim Macio).",
  spp: "Olá, Dra. Janaina! Gostaria de agendar um horário na unidade de São Paulo do Potengi (Clínica Renaly Basílio).",
  finalCta:
    "Olá, Dra. Janaina! Gostaria de agendar minha avaliação pelo WhatsApp.",
};

export const HERO_CONTENT = {
  tag: "ESTÉTICA FACIAL E CORPORAL · NATAL E SÃO PAULO DO POTENGI",
  titleLines: [
    "Realce a sua beleza natural",
    "com segurança e",
    "técnica.",
  ],
  subtitle:
    "Protocolos personalizados de harmonização facial, corporal e cuidados com a pele. Resultados sutis e duradouros que respeitam os seus traços.",
  primaryCta: "Agendar minha avaliação",
  secondaryCta: "Conhecer procedimentos",
  seals: [
    "Atendimento individualizado",
    "Protocolos de alta performance",
    "Natal (Zona Sul) e São Paulo do Potengi",
  ],
};

export const ABOUT_CONTENT = {
  tag: "SOBRE A ESPECIALISTA",
  title: "Cuidado estético pensado para valorizar o que já é seu.",
  paragraphs: [
    "Acredito que a boa estética não muda quem você é. Ela devolve o frescor ao rosto e traz mais leveza para o dia a dia.",
    "Antes de indicar qualquer aplicação, faço uma avaliação presencial detalhada para entender o que incomoda você e montar um plano seguro, no ritmo certo para o seu objetivo.",
  ],
  cta: "Falar com a Janaina no WhatsApp",
};

export interface ProcedureItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const PROCEDURES_CONTENT = {
  tag: "PROTOCOLOS",
  title: "Tratamentos pensados para resultados naturais.",
  cta: "Quero saber qual o ideal para mim",
  items: [
    {
      id: "botox",
      number: "01",
      title: "Toxina Botulínica (Botox)",
      description:
        "Suaviza linhas de expressão e ajuda a prevenir marcas profundas, preservando a naturalidade dos seus movimentos.",
    },
    {
      id: "bioestimuladores",
      number: "02",
      title: "Bioestimuladores de Colágeno",
      description:
        "Estimulam a produção de colágeno da própria pele, devolvendo firmeza e viço de forma gradual.",
    },
    {
      id: "preenchimento",
      number: "03",
      title: "Preenchimento Facial",
      description:
        "Repõe volumes perdidos e define os contornos do rosto com precisão, sempre respeitando as suas proporções.",
    },
    {
      id: "lipoenzimatica",
      number: "04",
      title: "Lipoenzimática",
      description:
        "Procedimento minimamente invasivo para reduzir gordura localizada e melhorar o contorno facial ou corporal.",
    },
    {
      id: "pele",
      number: "05",
      title: "Tratamentos de Pele",
      description:
        "Protocolos voltados para melhorar textura, manchas e luminosidade, deixando a pele saudável ao longo do tempo.",
    },
  ] satisfies ProcedureItem[],
};

export const VIP_CONTENT = {
  tag: "LISTA VIP",
  title: "Entre para a Lista VIP da clínica",
  description:
    "Receba orientações práticas de cuidados com a pele, novidades de agenda e condições especiais em procedimentos selecionados. A participação é gratuita.",
  cta: "Entrar na Lista VIP",
};

export interface LocationItem {
  id: string;
  city: string;
  regionLabel: string;
  clinic: string;
  address?: string;
  hours: string;
  cta: string;
  whatsappMessage: string;
}

export const LOCATIONS_CONTENT = {
  tag: "ONDE ATENDEMOS",
  title: "Escolha a unidade mais próxima de você",
  items: [
    {
      id: "natal",
      city: "Natal",
      regionLabel: "Zona Sul",
      clinic: "Clínica Depilla, Capim Macio",
      address: "Rua Leôncio Etelvino de Medeiros, 2831, Natal - RN",
      hours: "Segunda a sábado, das 9h às 18h (com hora marcada)",
      cta: "Agendar em Natal",
      whatsappMessage: WHATSAPP_MESSAGES.natal,
    },
    {
      id: "spp",
      city: "São Paulo do Potengi",
      regionLabel: "Interior RN",
      clinic: "Clínica Renaly Basílio",
      hours: "Mediante agendamento prévio",
      cta: "Agendar em São Paulo do Potengi",
      whatsappMessage: WHATSAPP_MESSAGES.spp,
    },
  ] satisfies LocationItem[],
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_CONTENT = {
  tag: "TIRE SUAS DÚVIDAS",
  title: "Dúvidas frequentes",
  items: [
    {
      id: "avaliacao",
      question: "Como funciona a primeira avaliação?",
      answer:
        "Na avaliação, analisamos suas queixas, estrutura facial ou corporal e histórico de saúde para montar um plano de tratamento 100% personalizado, sem exageros e dentro do que você busca.",
    },
    {
      id: "naturalidade",
      question: "Os resultados ficam artificiais?",
      answer:
        "Não. Nossa prioridade é a naturalidade. Trabalhamos com doses e técnicas precisas para realçar seus traços e rejuvenescer a pele sem alterar a sua identidade.",
    },
    {
      id: "recuperacao",
      question: "Preciso me afastar das minhas atividades após os procedimentos?",
      answer:
        "A grande maioria dos procedimentos é minimamente invasiva e permite retorno quase imediato à rotina, seguindo apenas orientações simples de pós-atendimento.",
    },
    {
      id: "agendamento",
      question: "Como faço para agendar meu horário?",
      answer:
        "Basta clicar em qualquer botão de agendamento desta página para falar diretamente pelo WhatsApp e escolher o melhor dia e unidade para você.",
    },
  ] satisfies FaqItem[],
};

export const FINAL_CTA_CONTENT = {
  title: "Vamos conversar sobre o que você busca?",
  description:
    "Agende a sua avaliação pelo WhatsApp e tire suas dúvidas diretamente com a nossa equipe.",
  cta: "Agendar pelo WhatsApp",
  footerText:
    "Janaina Costa | Estética Facial e Corporal · Natal e São Paulo do Potengi · Todos os direitos reservados.",
};

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
