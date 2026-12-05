export type Categoria =
  | "Vender online"
  | "Marketing e vendas"
  | "Informática e escritório"
  | "Carreira e gestão"
  | "Tecnologia"
  | "Idiomas";

export interface Modulo {
  titulo: string;
  aulas: string[];
}

export interface Curso {
  slug: string;
  titulo: string;
  categoria: Categoria;
  nivel: string;
  cargaHoraria: number;
  descricao: string;
  modulos: Modulo[];
}

export const CATEGORIAS: Categoria[] = [
  "Vender online",
  "Marketing e vendas",
  "Informática e escritório",
  "Carreira e gestão",
  "Tecnologia",
  "Idiomas",
];

// Formato:
// ## slug | título | categoria | nível | horas | descrição
// Mn Título do módulo: aula; aula; aula
const FONTE = `
## afiliado-mercado-livre | Como se afiliar ao Mercado Livre | Vender online | Iniciante | 5.5h | Passo a passo para entrar no Programa de Afiliados e Criadores do Mercado Livre, gerar links, divulgar e receber comissões.
M1 Entendendo o programa: O que é o Programa de Afiliados e Criadores; Afiliado x Criador: diferenças; Como a comissão funciona (por categoria, venda direta e indireta); O que pode e o que não pode na divulgação
M2 Cadastro passo a passo: Requisitos: idade, conta no Mercado Livre e Mercado Pago, CPF ou CNPJ; Preenchendo o formulário e informando seus canais; Erros que travam a aprovação; Configurando o Mercado Pago para receber
M3 Gerando links e divulgando: Gerando links e usando o painel; Onde divulgar: Instagram, TikTok, WhatsApp, Telegram e site; Criando conteúdo que vende; Cupons, listas de produtos e perfil social
M4 Resultados e crescimento: Lendo as métricas do painel; Recebimento das comissões; Boas práticas para não ser bloqueado; Plano de 30 dias
## afiliado-shopee | Como se afiliar à Shopee | Vender online | Iniciante | 5.5h | Cadastro no Programa de Afiliados Shopee, geração de links, divulgação e recebimento das comissões.
M1 Entendendo o programa: O que é o Programa de Afiliados Shopee; Como a comissão funciona (base, extra e cookie); Quem pode participar; Afiliado x vendedor
M2 Cadastro passo a passo: Requisitos: idade e redes sociais públicas; Cadastro pelo site e pelo aplicativo; Prazo de aprovação; O que fazer se for reprovado
M3 Divulgação: Gerando links personalizados; Escolhendo produtos para divulgar; Conteúdo para Instagram, TikTok e WhatsApp; Lives e campanhas
M4 Resultados: Painel e relatórios; Como e quando recebe; Práticas proibidas que derrubam a conta; Plano de 30 dias
## criar-loja-shopee | Como criar sua loja na Shopee | Vender online | Iniciante | 7.0h | Do cadastro de vendedor ao primeiro pedido: CPF ou CNPJ, Central do Vendedor, anúncios, envio e recebimento.
M1 Antes de começar: Como a Shopee funciona para vendedores; CPF ou CNPJ: qual escolher; O que separar antes do cadastro; Custos: comissão, taxa fixa e programa de frete
M2 Cadastro da loja: Criando a conta de vendedor e confirmando o telefone; Loja pessoal (CPF) e loja empresarial (CNPJ); Conta bancária: mesma titularidade da loja; Convertendo de CPF para CNPJ
M3 Montando a loja: Perfil, logo e layout; Cadastrando o primeiro produto; Fotos, título e descrição que vendem; Preço e margem
M4 Envio e recebimento: Configurando o envio; Pedidos e atendimento ao cliente; Recebimento e saque; Nota fiscal: quando é necessária
M5 Crescimento: Campanhas e cupons; Métricas e reputação da loja; Vender sem estoque: como funciona e riscos; Plano de 30 dias
## criar-loja-mercado-livre | Como criar sua loja no Mercado Livre | Vender online | Iniciante | 5.5h | Cadastro de vendedor, CPF x CNPJ (MEI), anúncios, Mercado Envios, reputação e nota fiscal.
M1 Preparação: Como o Mercado Livre funciona para vendedores; CPF, MEI ou CNPJ: qual escolher; Limite de vendas por CPF e quando formalizar; Custos: tarifa de venda, frete e saque
M2 Cadastro: Criando conta de pessoa ou de empresa; Mercado Pago e dados de recebimento; Verificação de identidade; Migrando de CPF para CNPJ sem perder reputação
M3 Anúncios: Cadastrando o primeiro produto; Tipos de anúncio e como as tarifas mudam; Fotos, título e ficha técnica; Preço, frete e promoções
M4 Envio e reputação: Mercado Envios: Coleta, Flex e Full; Entregar no prazo e proteger a reputação; Reclamações, devoluções e mediações; Nota fiscal e obrigações
## entrar-tiktok-shop | Como entrar no TikTok Shop | Vender online | Iniciante | 5.5h | Cadastro no TikTok Shop Brasil: CNPJ/MEI, documentos, Seller Center, NF-e, produtos e primeiras vendas.
M1 Visão geral: O que é o TikTok Shop e como funciona; Exigência de CNPJ (MEI é aceito); Vender como loja x ser afiliado; Custos e comissões
M2 Preparação: Abrindo o MEI passo a passo; Documentos e selfie de verificação; Conta bancária no nome da empresa; Inscrição estadual, certificado digital A1 e NF-e: o que são e quando precisa
M3 Cadastro no Seller Center: Criando a conta; Preenchendo os dados da empresa e do responsável; Verificação e prazos; Erros que barram a aprovação e como corrigir
M4 Primeiros passos: Cadastrando produtos; Produtos proibidos e restritos; Missões de novo vendedor e comissão reduzida; Logística e primeiras vendas
## instagram-para-vendas | Instagram para Vendas | Marketing e vendas | Iniciante | 5.5h | Transforme o perfil em vitrine: bio, conteúdo, atendimento no direct e primeiros anúncios.
M1 Perfil que vende: Nome, bio e foto; Conta profissional e link na bio; Destaques e catálogo; Identidade visual simples
M2 Conteúdo: Feed, Reels e Stories: quando usar cada um; Roteiro de Reels que vende; Legendas e chamadas para ação; Calendário de 30 dias
M3 Da curtida à venda: Atendimento no direct; Respostas rápidas e WhatsApp; Prova social e depoimentos; Como fechar a venda
M4 Anúncios e métricas: Lendo os Insights; Impulsionando uma publicação; Primeira campanha; Erros comuns e regras da plataforma
## marketing-digital | Marketing Digital | Marketing e vendas | Iniciante | 5.5h | Fundamentos, conteúdo, tráfego pago e métricas para vender pela internet.
M1 Fundamentos: O que é marketing digital; Público e persona; Funil de vendas; Canais e onde investir
M2 Conteúdo e redes: Estratégia de conteúdo; SEO básico; E-mail e WhatsApp; Redes sociais: onde estar
M3 Tráfego pago: Como funciona o leilão de anúncios; Meta Ads básico; Google Ads básico; Orçamento e teste A/B
M4 Vendas e dados: Página de vendas e conversão; Pixel e rastreamento; CAC, CPC e ROI; Plano de marketing de 90 dias
## tecnicas-de-vendas | Técnicas de Vendas | Marketing e vendas | Iniciante | 5.5h | Da abordagem ao fechamento, presencial e online.
M1 Preparação: Mentalidade do vendedor; Conhecer produto e cliente; Prospecção; Primeira impressão
M2 Abordagem e diagnóstico: Perguntas que descobrem a necessidade; Escuta ativa; Apresentando valor; Contornando objeções
M3 Fechamento: Técnicas de fechamento; Negociação e desconto; Pós-venda; Fidelização
M4 Vendas online: Vendas por WhatsApp; Vendas por telefone e vídeo; Metas e indicadores; Plano de ação
## whatsapp-business | WhatsApp Business | Marketing e vendas | Iniciante | 5.5h | Configurar, organizar e vender pelo WhatsApp Business.
M1 Começando: Instalando e configurando; Perfil comercial; Catálogo; Diferença para o WhatsApp comum e para a API
M2 Atendimento: Mensagens automáticas; Respostas rápidas; Etiquetas e organização; Listas de transmissão e comunidades
M3 Vender: Atendimento que converte; Link de conversa e QR code; Divulgação nas redes; Boas práticas para evitar bloqueio
M4 Organização: Rotina de atendimento; Pós-venda e recompra; Métricas; Conhecendo o WhatsApp Business Platform
## excel-basico-avancado | Excel Básico e Avançado | Informática e escritório | Iniciante ao avançado | 7.0h | Do primeiro cálculo à tabela dinâmica, funções avançadas e projeto final.
M1 Primeiros passos: Conhecendo a interface; Digitando e formatando; Fórmulas básicas: SOMA e MÉDIA; Referências relativas e absolutas
M2 Funções essenciais: SE e SE aninhado; PROCV e PROCX; SOMASE e CONT.SE; Funções de texto e data
M3 Tabelas e gráficos: Tabelas e filtros; Formatação condicional; Gráficos; Validação de dados
M4 Tabela dinâmica: Criando uma tabela dinâmica; Segmentação e gráficos dinâmicos; Importando e limpando dados; Dashboard simples
M5 Avançado: Funções dinâmicas: FILTRO e ÚNICO; Introdução a macros; Proteção e impressão; Projeto final: controle financeiro
## introducao-informatica | Introdução à Informática | Informática e escritório | Iniciante | 5.5h | Computador, internet, segurança e ferramentas de escritório do zero.
M1 O computador: Hardware e software; Ligando, desligando e conhecendo o Windows; Arquivos e pastas; Atalhos úteis
M2 Internet: Navegadores; Pesquisando bem; E-mail; Segurança básica: senhas e golpes
M3 Escritório: Word básico; Planilha básica; Apresentação básica; Google Drive e nuvem
M4 No dia a dia: Videochamadas; Aplicativos e celular; Impressão e PDF; Projeto final
## canva | Canva | Informática e escritório | Iniciante | 5.5h | Crie posts, materiais de marca, apresentações e vídeos no Canva.
M1 Conhecendo o Canva: Conta e interface; Modelos e elementos; Texto, cores e fontes; Salvando e exportando
M2 Redes sociais: Posts e carrosséis; Stories e Reels; Capas e destaques; Calendário de conteúdo
M3 Marca e materiais: Kit de marca; Logo simples; Cartão e panfleto; Apresentações
M4 Vídeo e recursos de IA: Edição de vídeo básica; Recursos de IA do Canva; Trabalho em equipe; Projeto final
## power-bi | Power BI | Informática e escritório | Intermediário | 5.5h | Importar dados, modelar, criar medidas básicas e publicar relatórios.
M1 Introdução: O que é BI e o Power BI; Instalando e conhecendo a interface; Fontes de dados; Primeiro relatório
M2 Tratando dados: Power Query: importar; Limpeza e transformação; Combinando tabelas; Boas práticas
M3 Modelagem e DAX básico: Relacionamentos; Colunas e medidas; Funções DAX essenciais; Tabela calendário
M4 Visualizações e publicação: Gráficos e filtros; Layout de dashboard; Publicando e compartilhando; Projeto final
## elaboracao-de-curriculo | Elaboração de Currículo | Carreira e gestão | Iniciante | 4.5h | Currículo, LinkedIn e entrevista.
M1 Estrutura: Modelos e o que colocar; Dados e objetivo; Formatação e erros comuns
M2 Conteúdo: Resumo profissional; Currículo sem experiência; Conquistas e resultados
M3 LinkedIn e carta: Perfil no LinkedIn; Carta de apresentação; Onde procurar vagas
M4 Entrevista: Preparação; Perguntas comuns e respostas; Pós-entrevista
## departamento-pessoal | Departamento Pessoal | Carreira e gestão | Iniciante | 5.5h | Admissão, folha, férias, 13º e rescisão na prática.
M1 Admissão: Documentos e exame admissional; Registro e eSocial; Contrato de trabalho; Carteira de trabalho digital
M2 Folha de pagamento: Salário, horas extras e adicional noturno; Descontos: INSS e IRRF; FGTS e encargos; Holerite
M3 Férias e 13º: Cálculo de férias; 13º salário; Afastamentos e faltas; Benefícios
M4 Rescisão e rotinas: Tipos de desligamento; Cálculo rescisório; Obrigações acessórias e eSocial; Rotina mensal do DP
## inteligencia-artificial-pratica | Inteligência Artificial na Prática | Tecnologia | Iniciante | 5.5h | Usar IA no trabalho e nos negócios com segurança.
M1 Fundamentos: O que é IA generativa; Como escrever bons pedidos (prompts); Limites e erros da IA; Privacidade e uso ético
M2 Produtividade: Textos e e-mails; Pesquisa e resumos; Planilhas e análise de dados; Apresentações
M3 Imagem, áudio e vídeo: Criando imagens; Áudio e voz; Vídeo com IA; Direitos autorais e uso responsável
M4 IA nos negócios: Atendimento e vendas; Automações simples; Criando um assistente próprio; Projeto final
## ingles-do-zero | Inglês do Zero | Idiomas | Iniciante | 5.5h | Primeiros contatos até conversas simples do dia a dia.
M1 Primeiros contatos: Cumprimentos e apresentação; Alfabeto e números; Verbo to be; Pronomes e objetos
M2 Rotina: Present simple; Rotina diária; Horas e dias; Comidas e pedidos
M3 Cidade e viagem: There is e there are; Direções; Preposições de lugar; Aeroporto e hotel
M4 Passado e futuro: Past simple; Futuro com going to; Can e could; Prática de conversação
## energia-solar | Energia Solar | Tecnologia | Iniciante ao intermediário | 24h | Fundamentos de energia solar fotovoltaica, dimensionamento, instalação de painéis e inversores, sistemas híbridos e off-grid, manutenção e monitoramento. Carga horária estimada.
M1 Fundamentos fotovoltaicos: Radiação solar e efeito fotovoltaico; Componentes e tipos de sistemas; Leitura de consumo e conta de energia
M2 Dimensionamento de sistemas: Levantamento de cargas e demanda; Orientação, inclinação e sombreamento; Dimensionamento de módulos e inversores; Estimativa de geração e perdas
M3 Instalação de painéis e inversores: Planejamento e segurança no trabalho; Estruturas e fixação dos painéis; Cabos, conectores e proteções CC e CA; Instalação do inversor e comissionamento
M4 Sistemas híbridos e off-grid: Diferenças entre on-grid, híbrido e off-grid; Dimensionamento de baterias e autonomia; Controladores de carga e integração com inversores
M5 Manutenção e monitoramento: Inspeção e limpeza segura; Monitoramento de geração e alertas; Diagnóstico de perdas e plano de manutenção
## eletricista | Eletricista | Tecnologia | Iniciante | 32h | Fundamentos de elétrica residencial, instalações, quadros de distribuição, leitura de projetos e normas técnicas com foco em segurança. Carga horária estimada; atividades práticas exigem supervisão qualificada.
M1 Fundamentos de elétrica residencial: Tensão, corrente, resistência e potência; Circuitos e lei de Ohm; Corrente alternada e alimentação residencial; Instrumentos de medição e uso seguro
M2 Planejamento da instalação: Levantamento de pontos e cargas; Divisão de circuitos; Dimensionamento de condutores; Eletrodutos, caixas e conexões
M3 Quadros de distribuição: Organização e identificação dos circuitos; Disjuntores e coordenação das proteções; DR e DPS; Aterramento e equipotencialização
M4 Leitura de projetos elétricos: Símbolos e diagramas; Planta de pontos e circuitos; Diagrama unifilar e quadro de cargas
M5 Normas técnicas e segurança: Aplicação da ABNT NBR 5410 e da NR-10; Desenergização e impedimento de reenergização; EPIs, EPCs e limites de atuação
M6 Verificação e manutenção: Inspeção antes da energização; Testes e registros da instalação; Diagnóstico seguro de falhas residenciais
## nr-10 | NR-10 | Tecnologia | Formação básica em segurança | 40h | Segurança em instalações e serviços com eletricidade: riscos, EPIs, EPCs e procedimentos de trabalho seguro. Carga horária estimada de 40 horas; certificação depende dos requisitos da NR-10, instrutores habilitados e avaliação, não apenas de estudar o material. Curso livre sem reconhecimento do MEC.
M1 Segurança e riscos elétricos: Introdução à segurança com eletricidade; Choque elétrico e efeitos no organismo; Arco elétrico, queimaduras e quedas; Campos eletromagnéticos
M2 Análise e controle de riscos: Técnicas de análise de risco; Desenergização e bloqueio; Aterramento e equipotencialização; Barreiras, isolamento e sinalização; Proteção coletiva e medidas de controle
M3 Normas e proteção: Normas técnicas brasileiras; NR-10 e qualificação, habilitação, capacitação e autorização; Seleção e inspeção de EPIs; EPCs e ferramentas adequadas
M4 Procedimentos de trabalho seguro: Rotinas e procedimentos de trabalho; Documentação das instalações; Riscos adicionais: altura, umidade e áreas classificadas; Planejamento, comunicação e suspensão do serviço
M5 Emergências e prevenção: Proteção e combate a incêndios; Acidentes elétricos e prevenção; Primeiros socorros e acionamento de emergência; Responsabilidades individuais e da equipe
M6 Avaliação e certificação: Revisão com análise de situações de risco; Avaliação de aprendizagem; Requisitos de certificação e reciclagem; Certificado não substitui autorização do empregador nem habilitação profissional
## ar-condicionado | Ar-Condicionado | Tecnologia | Iniciante ao intermediário | 28h | Instalação de split, manutenção preventiva, limpeza, refrigeração, carga de fluido refrigerante e diagnóstico de defeitos comuns. Carga horária estimada; manuseio de refrigerantes e trabalhos elétricos exigem capacitação e equipamentos adequados.
M1 Fundamentos de climatização: Ciclo de refrigeração e componentes; Tipos de split e tecnologia inverter; Capacidade térmica e escolha do equipamento
M2 Instalação de split: Planejamento e posicionamento das unidades; Fixação, tubulação e drenagem; Flangeamento e torque conforme fabricante; Teste de estanqueidade e vácuo; Alimentação elétrica e partida assistida
M3 Manutenção preventiva e limpeza: Inspeção e plano de manutenção; Higienização de filtros, evaporadora e condensadora; Limpeza de drenos e verificação de vazamentos; Cuidados com eletrônica e produtos de limpeza
M4 Refrigeração e carga de gás: Identificação do fluido e segurança; Recolhimento de refrigerante sem liberação ao ambiente; Localização e correção de vazamentos; Carga por massa conforme fabricante
M5 Diagnóstico e reparo: Falta de refrigeração e congelamento; Ruídos e falhas de drenagem; Sensores, códigos de erro e falhas elétricas; Relatório técnico e teste após o reparo
`;

function parse(fonte: string): Curso[] {
  const cursos: Curso[] = [];
  for (const raw of fonte.split("\n")) {
    const linha = raw.trim();
    if (linha.startsWith("## ")) {
      const [slug, titulo, categoria, nivel, horas, descricao] = linha
        .slice(3)
        .split(" | ")
        .map((s) => s.trim());
      cursos.push({
        slug: slug ?? "",
        titulo: titulo ?? "",
        categoria: categoria as Categoria,
        nivel: nivel ?? "",
        cargaHoraria: parseFloat(horas ?? "0"),
        descricao: descricao ?? "",
        modulos: [],
      });
    } else if (/^M\d+ /.test(linha)) {
      const corpo = linha.replace(/^M\d+ /, "");
      const idx = corpo.indexOf(": ");
      const titulo = corpo.slice(0, idx);
      const aulas = corpo
        .slice(idx + 2)
        .split("; ")
        .map((s) => s.trim())
        .filter(Boolean);
      cursos[cursos.length - 1]?.modulos.push({ titulo, aulas });
    }
  }
  return cursos;
}

export const CURSOS: Curso[] = parse(FONTE);

export function totalAulas(curso: Curso): number {
  return curso.modulos.reduce((n, m) => n + m.aulas.length, 0);
}

export function formatarHoras(h: number): string {
  const horas = Math.floor(h);
  const min = Math.round((h - horas) * 60);
  return min ? `${horas}h${String(min).padStart(2, "0")}` : `${horas}h`;
}