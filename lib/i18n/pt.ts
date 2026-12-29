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
    sub: "Como vai ser sua experiência conosco e o que entregamos em cada etapa.",
    steps: [
      {
        id: "contact",
        title: "Primeiro contato",
      },
      {
        id: "planning",
        title: "Planejamento",
      },
      {
        id: "build",
        title: "Construção",
      },
      {
        id: "launch",
        title: "Implantação",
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
    eyebrow: "Vamos começar esse projeto?",
    title: "Contato",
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
      error: "Erro no envio",
      close: "Fechar mensagem",
      notifications: "Notificações",
      fieldErrors: {
        required: "Preencha este campo.",
        tooLong: "Texto longo demais.",
        invalidName: "Use só letras, números, espaços, - e '.",
        invalidEmail: "Use o formato nome@exemplo.com.",
      },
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
      sub: "Usamos a engenharia de software e a inteligência artificial para entregar o seu projeto de forma rápida e simples, para que você se concentre no seu negócio.",
      items: [
        {
          id: "web",
          title: "Criação de sites",
          body: "Da compra do domínio à configuração do servidor, sob medida para o projeto e sem inflar custos.",
        },
        {
          id: "payments",
          title: "Pagamentos e integrações",
          body: "Integração com APIs de pagamento e criação de e-commerces, billing por uso, com transparência e segurança.",
        },
        {
          id: "consulting",
          title: "Consultoria",
          body: "Planejamento e documentação para você tomar decisões e ter posse do projeto. Aqui você decide o nível de profundidade, também ensinamos nossos clientes.",
        },
        {
          id: "ai",
          title: "Engenharia de IA aplicada",
          body: "Aqui usamos o que há de novo no mercado para acelerar o processo sem abrir mão da qualidade.",
        },
        {
          id: "observability",
          title: "Observabilidade e análise de dados",
          body: "Sinais, alertas e dados para saber se funcionou e ajustar a estratégia. Acompanhamentos mensais ou trimestrais.",
        },
        {
          id: "backend",
          title: "Backend e sistemas distribuídos",
          body: "Não entregamos apenas visuais bonitos, também trabalhamos com construções back-end para que seu negócio já existente seja expandido.",
        },
      ],
    },
    showcase: {
      eyebrow: "Vitrine",
      title: "Projetos e experiências",
      projects: [
        {
          id: "whales",
          name: "Whales Forecast",
          href: "/whales-prevision/pt",
          image: "/showcase/whales-pt.png",
          imageAlt: "Print do Whales Forecast: mapa da costa brasileira com o deslocamento sazonal observado e o painel com a previsão da temporada.",
          category: "Análise de Dados · Mapa interativo",
          body: "Open Source que mostra dados observados de avistamentos de baleias na costa brasileira e estimativas de um modelo para a próxima temporada.",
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
        contact: "Você entra em contato pelo nosso formulário e nós responderemos em até 1 dia útil, para entender seu problema e apresentar nossas soluções.",
        planning: "Entendemos quais soluções são mais rápidas e viáveis para seu caso, trazemos um contrato individual e o planejamento do projeto, com datas para validação e feedbacks constantes.",
        build: "Começamos a implementação do código, configurações necessárias e preparação de ambientes. De acordo com os feedbacks, evoluímos a solução ou explicamos seus limites, assim não há retrabalho e não haverá surpresas na entrega.",
        launch: "Colocamos sua solução no ar, com segurança e estabilidade. Resolvemos para você os detalhes chatos como domínio, hospedagem e configurações de SEO.",
        analytics: "Conforme contratado teremos reuniões mensais ou trimestrais para verificar como a solução está se comportando, entender se algo na implementação não está correto, ou fazer novos orçamentos para novas alterações. Bugs e alertas de erro desconhecidos são cobertos por nós.",
        docs: "Todos os projetos são entregues com documentos que permitem a continuidade do projeto com outros profissionais, você recebe um projeto que consegue entender e traçar novas rotas, sem ficar preso à nossa avaliação. Fazemos isso pois confiamos que a entrega será satisfatória e queremos nossos clientes empoderados com a tecnologia que compraram.",
      },
      stepLabel: "Etapa",
      starsLabel: "Etapas do processo",
    },
  },
}
