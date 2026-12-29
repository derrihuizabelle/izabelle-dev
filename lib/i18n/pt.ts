import { LINKEDIN_DISPLAY, LINKEDIN_URL } from "@/lib/contact"
import type { Dictionary } from "./types"

export const pt: Dictionary = {
  meta: {
    title: "Derritech · Engenharia de Software Aplicada",
    description:
      "Engenharia de software aplicada e consultoria — programadora freelancer em Nova Friburgo (RJ). Backend, sistemas distribuídos, pagamentos e web, com experiência em big techs (Nubank, Stone). Projetos locais e remotos.",
    keywords: [
      "engenharia de software aplicada",
      "consultoria de software",
      "consultoria em engenharia de software",
      "programadora freelancer Nova Friburgo",
      "programador freelancer Nova Friburgo",
      "desenvolvedora freelancer Nova Friburgo",
      "freelancer Nova Friburgo",
      "criação de sites Nova Friburgo",
      "desenvolvimento de software Nova Friburgo",
      "programadora Nova Friburgo RJ",
      "engenheira de software freelancer",
      "Izabelle Derrihú",
      "backend",
      "Clojure",
      "Kafka",
      "desenvolvimento web",
      "programação",
      "inteligência artificial",
    ],
  },
  nav: {
    ariaPrimary: "Principal",
  },
  theme: {
    toLight: "Mudar para tema claro",
    toDark: "Mudar para tema escuro",
  },
  lang: {
    switchTo: "English",
    label: "Idioma",
  },
  hero: {
    aria: "Introdução",
  },
  howIWork: {
    sub: "Como eu trabalho aplicando conceitos de engenharia e arquitetura de software para entregar valor de forma eficiente e escalável.",
    steps: [
      {
        id: "discovery",
        title: "Discovery",
      },
      {
        id: "planning",
        title: "Planejamento",
      },
      {
        id: "shipping",
        title: "Implantação",
      },
      {
        id: "observability",
        title: "Observabilidade",
      },
      {
        id: "analytics",
        title: "Análise de dados",
      },
      {
        id: "docs",
        title: "Documentação e entrega",
      },
    ],
  },
  contact: {
    eyebrow: "Dúvidas, oportunidades ou só bater um papo?",
    title: "Contato",
    sub: LINKEDIN_URL
      ? "Mande uma mensagem por aqui ou fale comigo no LinkedIn."
      : "Mande uma mensagem por aqui.",
    items: [
      ...(LINKEDIN_URL
        ? [
            {
              label: "LinkedIn",
              value: LINKEDIN_DISPLAY || "LinkedIn",
              href: LINKEDIN_URL,
              icon: "in",
            },
          ]
        : []),
    ],
    form: {
      name: "Nome",
      email: "Seu e-mail",
      message: "Mensagem",
      submit: "Enviar mensagem",
      sending: "Enviando…",
      success: "Mensagem enviada. Respondo no e-mail que você informou.",
      error: "A mensagem não foi enviada. Confira os campos e tente de novo em alguns minutos.",
    },
  },
  footer: "Derritech · Software sob medida & consultoria · Brasil",
  studio: {
    nav: {
      services: "Serviços",
      showcase: "Vitrine",
      process: "Processo",
      contact: "Contato",
      cta: "Começar projeto",
      ariaFooter: "Rodapé",
    },
    hero: {
      eyebrow: "Engenharia de software aplicada · Consultoria",
      title: "Software sob medida",
      sub: "Sites e sistemas com acabamento de alto padrão, enquanto você cuida do seu negócio — com análise e consultoria para guiar cada decisão até o sucesso.",
      ctaStudio: "Conheça o estúdio",
    },
    services: {
      eyebrow: "Serviços",
      title: "O que fazemos",
      sub: "Engenharia de software aplicada e consultoria, de um site simples a um sistema mais complexo.",
      items: [
        {
          id: "web",
          title: "Criação de sites",
          body: "Da compra do domínio à configuração do servidor, sob medida para o projeto e sem inflar custos.",
        },
        {
          id: "payments",
          title: "Pagamentos e integrações",
          body: "APIs, API gateway e billing por uso, com a experiência de Nubank, Grupo Stone e idwall.",
        },
        {
          id: "ai",
          title: "Engenharia de IA aplicada",
          body: "IA aplicada na entrega de features, como no meu trabalho com produtos no Nubank.",
        },
        {
          id: "consulting",
          title: "Consultoria",
          body: "Discovery, planejamento e documentação para você tomar decisões e ter posse do projeto.",
        },
        {
          id: "observability",
          title: "Observabilidade e análise de dados",
          body: "Sinais, alertas e dados para saber se funcionou e ajustar a estratégia.",
        },
        {
          id: "backend",
          title: "Backend e sistemas distribuídos",
          body: "Microsserviços, eventos e soluções em nuvem, com mudanças pequenas, testadas e com caminho de rollback.",
        },
      ],
    },
    showcase: {
      eyebrow: "Vitrine",
      title: "Projetos e experiências",
      sub: "Projetos meus e os capítulos da minha carreira em empresas.",
      projects: [
        {
          id: "whales",
          name: "Whales Forecast",
          href: "/whales-prevision/pt",
          image: "/showcase/whales-pt.png",
          imageAlt: "Print do Whales Forecast: mapa da costa brasileira com o deslocamento sazonal observado e o painel com a previsão da temporada.",
          category: "Projeto próprio · Dados · Mapa interativo",
          body: "Mapa da temporada de baleias-jubarte na costa brasileira. Mostra dados observados de avistamentos e estimativas de um modelo para a próxima temporada, com intervalos — não é uma rota prevista.",
          tags: ["Next.js", "Dados abertos", "Modelo estatístico"],
        },
        {
          id: "desktchi",
          name: "Desktchi",
          href: "https://github.com/caramelotech/desktchi",
          image: "/showcase/desktchi.png",
          imageAlt: "Quadro da demo simulada do Desktchi, feita com a arte e as animações reais do app: um bichinho verde sobre uma janela pede uma pausa depois de 5 horas no computador.",
          category: "Projeto próprio · App de desktop · Protótipo",
          body: "Um bichinho que mora na área de trabalho: nasce de um ovo, pede uma pausa quando você passa tempo demais no computador e avisa antes das reuniões. Protótipo para Windows e macOS, com código aberto no GitHub.",
          tags: ["Tauri 2", "Rust", "Windows e macOS"],
        },
      ],
      prev: "Projeto anterior",
      next: "Próximo projeto",
      experienceLabel: "Experiência profissional",
      experience: [
        {
          company: "Nubank",
          title: "Produtos de pagamentos",
          summary: "Features que ajudam usuários em todo o Brasil a gerenciar a vida financeira, com Clojure, microsserviços e nuvem.",
        },
        {
          company: "idwall",
          title: "Plataforma de billing por uso",
          summary: "Front em React e APIs em Java e Node.js para o time de cobrança gerenciar o uso dos clientes.",
        },
        {
          company: "Grupo Stone",
          title: "API Gateway e processamento de pagamentos",
          summary: "Um API gateway e sistemas que computavam o fluxo de pagamentos das maquininhas.",
        },
      ],
    },
    process: {
      eyebrow: "Processo",
      title: "Da primeira conversa ao ar",
      summaries: {
        discovery: "Entender o problema e o impacto antes de propor uma solução.",
        planning: "Quebrar o trabalho em passos reversíveis e trazer riscos cedo.",
        shipping: "Mudanças pequenas e graduais, testadas, com caminho claro de rollback.",
        observability: "Definir como saber que funcionou e preparar um plano de alertas.",
        analytics: "Aprender com os dados e ajustar a estratégia.",
        docs: "Entregar com documentação para você tomar posse do projeto.",
      },
      stepLabel: "Etapa",
      starsLabel: "Etapas do processo",
    },
  },
}
