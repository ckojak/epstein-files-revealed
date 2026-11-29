// NOVO ARQUIVO. Conteúdo do curso "Como se afiliar à Shopee".
// Fontes conferidas em 29/11/2026: Blog oficial da Shopee (atualizado em 16/06/2026) + reportagens e blogs de mercado.
import type { ConteudoCurso, Questao } from "@/data/conteudo";

const q = (pergunta: string, opcoes: string[], correta: number, explicacao: string): Questao => ({ pergunta, opcoes, correta, explicacao });

const AVISO = "Regras, porcentagens e prazos mudam. Os dados desta aula foram conferidos em 29/11/2026 no Blog oficial da Shopee e em reportagens. Confirme no painel e nos Termos do programa antes de decidir.";

const curso: ConteudoCurso = {
  atualizadoEm: "2026-11-29",
  aulas: {
    // ---------- MÓDULO 1 ----------
    "1-1": {
      objetivo: "Entender o que é o programa e como você ganha dinheiro com ele.",
      blocos: [
        { t: "p", texto: "No Programa de Afiliados Shopee você recebe links personalizados dos produtos vendidos na plataforma e os divulga em redes sociais, sites ou blogs. Quando alguém compra por um link seu, a Shopee paga uma comissão." },
        { t: "titulo", texto: "Em uma frase" },
        { t: "p", texto: "Você não vende, não tem estoque e não envia nada. Você indica; a Shopee cuida da venda, do pagamento e da entrega." },
        { t: "lista", itens: [
          "A inscrição é gratuita.",
          "Você precisa se cadastrar e ser aprovado antes de divulgar links.",
          "Só vale a venda validada pela Shopee.",
          "Os ganhos dependem do seu esforço de divulgação.",
        ] },
        { t: "atencao", texto: AVISO },
      ],
      resumo: ["Você divulga links e ganha comissão por vendas validadas", "Sem estoque e sem envio", "Cadastro gratuito, com aprovação"],
    },
    "1-2": {
      objetivo: "Entender os três conceitos que definem quanto você ganha: comissão base, comissão extra e cookie.",
      blocos: [
        { t: "lista", itens: [
          "Comissão base: percentual que a Shopee paga pela venda. Varia conforme a categoria do produto e o tipo de loja (por exemplo, loja oficial ou vendedor comum). Fontes de mercado citam de 3% a 15%, mas a tabela que vale é a do seu painel.",
          "Comissão extra: marcas e lojas podem criar campanhas que pagam um adicional a quem divulga seus produtos. Todos os afiliados podem participar, e o extra se soma à comissão base. Em campanhas, alguns percentuais passam de 20%.",
          "Cookie (janela de atribuição): depois do clique no seu link, a compra pode acontecer até 7 dias depois e ainda gerar comissão para você, segundo fontes de mercado. Se a pessoa clicar no link de outro afiliado antes de comprar, a comissão pode ir para o outro.",
        ] },
        { t: "dica", texto: "No painel, procure as ofertas de comissão extra e compare o valor em reais, não só a porcentagem." },
        { t: "atencao", texto: AVISO },
      ],
      resumo: ["Comissão base varia por categoria e tipo de loja", "Comissão extra vem de campanhas de marcas e lojas", "Cookie de cerca de 7 dias: confirme no painel"],
    },
    "1-3": {
      objetivo: "Saber quem pode participar do programa.",
      blocos: [
        { t: "p", texto: "A Shopee diz que o programa é aberto a quem tem interesse em renda extra. Na inscrição você escolhe participar como pessoa física (CPF) ou pessoa jurídica (CNPJ)." },
        { t: "lista", itens: [
          "Conta ativa de comprador na Shopee.",
          "Ter 18 anos ou mais (requisito citado por fontes de mercado).",
          "Ao menos um perfil em rede social ou site onde você vai divulgar.",
          "Não há exigência de número mínimo de seguidores, segundo fontes de mercado.",
        ] },
        { t: "dica", texto: "Você pode começar como pessoa física. Quem já tem CNPJ pode se cadastrar como pessoa jurídica." },
        { t: "atencao", texto: "Os requisitos do cadastro podem mudar. Os Termos do programa são a regra final." },
      ],
      resumo: ["Aberto a pessoa física e pessoa jurídica", "Conta de comprador e perfil em rede social ou site", "Sem mínimo de seguidores, segundo fontes de mercado"],
    },
    "1-4": {
      objetivo: "Diferenciar afiliado de vendedor e saber que dá para ser os dois.",
      blocos: [
        { t: "lista", itens: [
          "Afiliado: divulga produtos de outras lojas e ganha comissão. Não tem estoque, não envia e não atende reclamação de entrega.",
          "Vendedor: tem loja na Shopee, cadastra produtos, cuida de estoque, envio e atendimento, e paga taxas sobre as vendas.",
        ] },
        { t: "p", texto: "Fontes de mercado indicam que quem já vende na Shopee também pode ser afiliado. Se esse for o seu caso, confira nos Termos se existe alguma restrição, por exemplo para divulgar os próprios produtos." },
        { t: "dica", texto: "Afiliado é um bom primeiro passo para entender o que vende, antes de montar uma loja." },
      ],
      resumo: ["Afiliado indica; vendedor vende e entrega", "Afiliado não precisa de estoque", "Dá para ser os dois: confira os Termos"],
    },

    // ---------- MÓDULO 2 ----------
    "2-1": {
      objetivo: "Conferir se você está pronto para se cadastrar.",
      blocos: [
        { t: "passos", itens: [
          "Tenha uma conta de comprador na Shopee, com e-mail que você acessa.",
          "Escolha onde vai divulgar: Instagram, TikTok, YouTube, Facebook, WhatsApp, site ou blog.",
          "Deixe o perfil público e com algumas publicações reais.",
          "Separe seus dados: nome completo, telefone, endereço e e-mail.",
          "Se for pessoa jurídica, tenha o CNPJ ativo.",
        ] },
        { t: "p", texto: "Quem avalia a inscrição precisa conseguir ver o que você publica. Perfil privado ou vazio aumenta o risco de a inscrição não avançar." },
        { t: "atencao", texto: "A Shopee não publica uma lista oficial de motivos de recusa. Estes são cuidados que reduzem o risco." },
      ],
      resumo: ["Conta de comprador e canal de divulgação", "Perfil público e com publicações", "Dados pessoais em mãos"],
    },
    "2-2": {
      objetivo: "Fazer a inscrição pela Plataforma de Afiliados, no site ou no aplicativo.",
      blocos: [
        { t: "passos", itens: [
          "Entre na sua conta Shopee com e-mail e senha (ou pelo Google ou Facebook).",
          "Preencha o formulário na Plataforma de Afiliados da Shopee: nome, telefone, endereço e e-mail.",
          "Peça o código de verificação por e-mail e digite no campo indicado.",
          "Informe as redes sociais ou o site em que vai divulgar.",
          "Responda a pesquisa sobre como conheceu o programa.",
          "Aguarde o contato da equipe por e-mail.",
        ] },
        { t: "p", texto: "Pelo aplicativo, fontes de mercado indicam o caminho pelo menu “Eu” e pela opção de Programa de Afiliados ou Criadores e Afiliados." },
        { t: "atencao", texto: "Os nomes dos botões e a ordem das telas podem mudar. Se a tela estiver diferente, procure pela opção de inscrição no programa de afiliados." },
      ],
      resumo: ["Cadastro com login, formulário e código por e-mail", "Informe os canais onde você divulga", "Depois do envio, aguarde o e-mail da equipe"],
    },
    "2-3": {
      objetivo: "Saber quanto tempo esperar e como acompanhar a aprovação.",
      blocos: [
        { t: "p", texto: "Depois da inscrição, a equipe da Shopee avalia o seu perfil e responde por e-mail. Fontes de mercado citam de 3 a 5 dias úteis, mas esse prazo pode variar." },
        { t: "lista", itens: [
          "Olhe a caixa de entrada e também o spam.",
          "Não envie várias inscrições para o mesmo perfil.",
          "Enquanto espera, continue publicando conteúdo real no seu canal.",
          "Só comece a divulgar links depois de aprovado.",
        ] },
      ],
      resumo: ["A resposta vem por e-mail", "Prazo citado: 3 a 5 dias úteis, podendo variar", "Não duplique a inscrição"],
    },
    "2-4": {
      objetivo: "Saber o que fazer se a inscrição não for aprovada.",
      blocos: [
        { t: "lista", itens: [
          "Releia o e-mail da Shopee: ele pode indicar o motivo.",
          "Confira se os links das suas redes abrem e se o perfil está público.",
          "Revise se os dados do cadastro estão corretos e completos.",
          "Publique mais conteúdo real e consistente no canal.",
          "Use a Central de Ajuda da Shopee para tirar dúvidas antes de tentar de novo.",
        ] },
        { t: "atencao", texto: "Não crie várias contas nem use dados de outra pessoa para tentar entrar. Isso pode piorar a situação. Em caso de dúvida, os Termos do programa valem mais do que qualquer curso." },
      ],
      resumo: ["Leia o e-mail e corrija o que for possível", "Fortaleça o perfil antes de tentar de novo", "Nunca use várias contas nem dados de terceiros"],
    },

    // ---------- MÓDULO 3 ----------
    "3-1": {
      objetivo: "Gerar links personalizados dos produtos que você quer divulgar.",
      blocos: [
        { t: "p", texto: "Depois de aprovado, você acessa links personalizados dos produtos vendidos na Shopee pela Plataforma de Afiliados ou pelo aplicativo." },
        { t: "passos", itens: [
          "Abra a plataforma de afiliados e entre com a sua conta.",
          "Escolha o produto, ou copie o endereço da página dele na Shopee.",
          "Use o gerador de links do painel para criar o seu link personalizado.",
          "Copie o link e teste no celular: ele deve abrir o produto certo.",
        ] },
        { t: "dica", texto: "Use sempre o link gerado pelo painel. Link comum, sem a identificação do afiliado, não gera comissão." },
        { t: "atencao", texto: "Os nomes das opções podem mudar. Procure pelo gerador de links no painel." },
      ],
      resumo: ["Gere o link pelo painel de afiliados", "Teste o link antes de divulgar", "Link comum não gera comissão"],
    },
    "3-2": {
      objetivo: "Escolher produtos com mais chance de venda e de boa comissão.",
      blocos: [
        { t: "lista", itens: [
          "Foque em uma categoria que você conhece. Quem fala de um assunto com segurança passa mais confiança.",
          "Dê preferência a produtos com boas avaliações e vendedor bem avaliado.",
          "Olhe as ofertas de comissão extra no painel.",
          "Pense no público do seu canal: o que ele já pede ou comenta?",
          "Confira se o produto ainda tem estoque antes de divulgar.",
        ] },
        { t: "dica", texto: "Compare o valor da comissão em reais. Um produto mais caro com percentual menor pode render mais." },
      ],
      resumo: ["Escolha um nicho que você conhece", "Prefira produtos bem avaliados e com estoque", "Use as ofertas de comissão extra"],
    },
    "3-3": {
      objetivo: "Criar conteúdos curtos para Instagram, TikTok e WhatsApp.",
      blocos: [
        { t: "lista", itens: [
          "Instagram: reels curtos, stories mostrando o produto e link na bio. Reportagem de julho de 2026 cita parceria da Meta com a Shopee levando o programa de afiliados ao Instagram; confira se já está disponível para você.",
          "TikTok: vídeos de “achadinhos” e comparações.",
          "WhatsApp: listas e grupos, só com quem aceitou receber.",
        ] },
        { t: "titulo", texto: "Roteiro de 30 segundos" },
        { t: "passos", itens: [
          "Gancho de 3 segundos, com um problema ou uma surpresa.",
          "Mostre o produto de verdade.",
          "Cite 2 ou 3 benefícios reais.",
          "Fale o preço visto no anúncio e a data em que você conferiu.",
          "Chamada: “link na bio” ou “link no comentário”.",
        ] },
        { t: "atencao", texto: "Avise que o link é de afiliado e não prometa o que não está no anúncio." },
      ],
      resumo: ["Um canal de cada vez", "Mostre o produto, benefícios e preço com a data", "Avise que é link de afiliado"],
    },
    "3-4": {
      objetivo: "Usar lives e campanhas para vender mais.",
      blocos: [
        { t: "p", texto: "A Shopee incentiva lives de afiliados, e fontes de mercado citam as lives como um dos benefícios do programa." },
        { t: "lista", itens: [
          "Lives: mostre o produto em uso, responda perguntas e avise o que está nos links.",
          "Campanhas: a Shopee faz campanhas com datas e ofertas especiais. Acompanhe o painel para saber o que está valendo.",
          "Comissão extra: campanhas de marcas costumam ter prazo. Divulgue enquanto estiver ativa.",
        ] },
        { t: "dica", texto: "Planeje a live com 5 a 8 produtos, escolhidos antes, e teste os links no celular." },
        { t: "atencao", texto: "Regras de campanhas e de lives mudam. Confira no painel e nos Termos." },
      ],
      resumo: ["Lives mostram o produto em uso", "Campanhas têm datas e ofertas especiais", "Comissão extra costuma ter prazo"],
    },

    // ---------- MÓDULO 4 ----------
    "4-1": {
      objetivo: "Ler os números do painel e saber o que melhorar.",
      blocos: [
        { t: "p", texto: "O painel mostra o desempenho dos seus links. Procure por cliques, pedidos e comissão." },
        { t: "titulo", texto: "Taxa de conversão" },
        { t: "p", texto: "Taxa de conversão = pedidos dividido por cliques, vezes 100. Exemplo: 300 cliques e 9 pedidos dão 3%." },
        { t: "lista", itens: [
          "Muitos cliques e poucos pedidos: o conteúdo atrai, mas o produto ou o preço não convence.",
          "Poucos cliques: melhore o gancho e a chamada para o link.",
          "Links com produtos sem estoque ou fora de campanha perdem comissão: atualize sempre.",
        ] },
      ],
      resumo: ["Acompanhe cliques, pedidos e comissão", "Conversão = pedidos / cliques x 100", "Atualize links antigos"],
    },
    "4-2": {
      objetivo: "Entender como e quando a comissão chega, para pessoa física e jurídica.",
      blocos: [
        { t: "p", texto: "Segundo o Blog da Shopee, só recebe quem atingir o mínimo de R$ 30 em comissão." },
        { t: "lista", itens: [
          "Pessoa física: recebe até o dia 10 de cada mês, na carteira ShopeePay. Preencha os dados fiscais e bancários iguais aos do eSocial (nome, CPF, PIS e data de nascimento).",
          "Pessoa jurídica: recebe até o dia 30 de cada mês, na conta PJ informada, e só depois de emitir nota fiscal. A Shopee envia um e-mail no dia 1 pedindo a nota, que deve ser anexada até o dia 5.",
        ] },
        { t: "titulo", texto: "Descontos" },
        { t: "lista", itens: [
          "Pessoa física: retenção de 11% de INSS e imposto de renda (IRRF) progressivo. Quem mora na cidade de São Paulo sem inscrição no CCM pode ter ISS retido.",
          "Pessoa jurídica: IRRF de 1,5% conforme o código de serviço da nota, sem retenção para quem é do Simples Nacional.",
        ] },
        { t: "atencao", texto: "A Shopee leva um tempo para validar os pedidos antes de pagar; fontes de mercado falam em 30 a 60 dias. Converse com um contador sobre impostos." },
      ],
      resumo: ["Mínimo de R$ 30 para receber", "PF: até dia 10, no ShopeePay; PJ: até dia 30, com nota fiscal", "Há retenção de impostos: fale com um contador"],
    },
    "4-3": {
      objetivo: "Manter sua conta saudável e evitar práticas que derrubam a conta.",
      blocos: [
        { t: "p", texto: "A Shopee monitora cliques e atividades suspeitas. Repetir práticas proibidas pode resultar em perda de comissões e bloqueio da conta. A lista completa está nos Termos e Condições do programa." },
        { t: "titulo", texto: "Evite" },
        { t: "lista", itens: [
          "Cliques falsos, robôs ou qualquer tráfego artificial.",
          "Spam e mensagens em massa para quem não pediu.",
          "Prometer preço, desconto ou prazo que não está no anúncio.",
          "Fingir ser a loja oficial da Shopee.",
          "Comprar pelo próprio link para ganhar comissão: confira nos Termos se é permitido.",
        ] },
        { t: "titulo", texto: "Faça" },
        { t: "lista", itens: [
          "Avise que o link é de afiliado.",
          "Fale só o que sabe ou o que está no anúncio.",
          "Atualize ou apague posts com preço ou campanha vencida.",
        ] },
      ],
      resumo: ["Os Termos do programa são a regra principal", "Cliques falsos e spam são riscos sérios", "Transparência protege a sua conta"],
    },
    "4-4": {
      objetivo: "Sair com um plano simples para os primeiros 30 dias.",
      blocos: [
        { t: "passos", itens: [
          "Semana 1: faça a inscrição, preencha os dados de pagamento e gere 10 links de uma categoria que você conhece.",
          "Semana 2: escolha um canal e publique 5 conteúdos com o roteiro de 30 segundos.",
          "Semana 3: abra o painel, veja cliques e pedidos e repita o que funcionou.",
          "Semana 4: teste uma live curta ou um produto de comissão extra e atualize os links antigos.",
        ] },
        { t: "dica", texto: "A meta dos primeiros 30 dias é a primeira venda e o aprendizado, não ficar rico. Constância vence pressa." },
        { t: "atencao", texto: "O curso não garante aprovação no programa, vendas ou ganhos." },
      ],
      resumo: ["Semana 1: inscrição e links", "Semana 2: conteúdo em um canal", "Semanas 3 e 4: medir, repetir e testar lives"],
    },
  },

  simulado1: [
    q("Como o afiliado ganha dinheiro no Programa da Shopee?", ["Vendendo produtos do próprio estoque", "Recebendo comissão por vendas validadas feitas pelo seu link", "Pagando uma mensalidade à Shopee", "Revendendo cupons"], 1, "O afiliado divulga links personalizados e recebe comissão pelas vendas validadas."),
    q("O que é a comissão extra?", ["Uma taxa que o afiliado paga", "Um adicional pago por marcas e lojas em campanhas, somado à comissão base", "Um desconto para o comprador", "Um prêmio sorteado"], 1, "Marcas e lojas podem criar campanhas que pagam comissão adicional a quem divulga seus produtos."),
    q("Segundo fontes de mercado, por quanto tempo vale o cookie do link?", ["Só no momento do clique", "Cerca de 7 dias", "Um ano", "Para sempre"], 1, "Fontes de mercado citam cerca de 7 dias de janela de atribuição. Confirme no painel."),
    q("Qual destes é um requisito citado para o cadastro?", ["Ter loja na Shopee", "Ter 100 mil seguidores", "Ter conta de comprador e um perfil ou site para divulgar", "Pagar uma taxa de adesão"], 2, "Fontes citam conta de comprador, 18 anos ou mais e um perfil em rede social ou site. Não há mínimo de seguidores."),
    q("Qual a principal diferença entre afiliado e vendedor?", ["O afiliado cuida do estoque", "O vendedor só divulga", "O afiliado indica produtos e não precisa de estoque; o vendedor vende e entrega", "Não existe diferença"], 2, "O vendedor tem loja, estoque e envio. O afiliado apenas divulga."),
  ],

  simulado2: [
    q("Qual link gera comissão?", ["Qualquer link copiado da barra do navegador", "O link personalizado gerado pelo painel de afiliados", "Um link de outra loja", "Um print do produto"], 1, "Só o link gerado pelo painel identifica o afiliado."),
    q("Um link teve 300 cliques e 9 pedidos. Qual a taxa de conversão?", ["0,3%", "3%", "30%", "9%"], 1, "9 dividido por 300 = 0,03, ou seja, 3%."),
    q("Segundo o Blog da Shopee, quando a pessoa física recebe a comissão?", ["No mesmo dia da venda", "Até o dia 10 de cada mês, na carteira ShopeePay, com mínimo de R$ 30", "Uma vez por ano", "Só por cheque"], 1, "O pagamento para PF é até o dia 10 de cada mês, no ShopeePay, e exige mínimo de R$ 30 em comissão."),
    q("O que a pessoa jurídica precisa fazer para receber?", ["Nada", "Emitir nota fiscal conforme o pedido da Shopee", "Pagar uma taxa de adesão", "Abrir uma loja"], 1, "A comissão da PJ só é paga após a emissão e o envio da nota fiscal."),
    q("Qual prática é correta ao divulgar?", ["Avisar que o link é de afiliado", "Usar robôs para gerar cliques", "Prometer descontos que não existem", "Fingir ser a loja oficial"], 0, "Transparência protege a sua conta."),
  ],

  prova: [
    q("O programa de afiliados da Shopee aceita:", ["Só pessoas físicas", "Só empresas", "Pessoas físicas (CPF) e jurídicas (CNPJ)", "Só vendedores"], 2, "Na inscrição você escolhe pessoa física ou jurídica."),
    q("Qual é o primeiro passo da inscrição pela Plataforma de Afiliados?", ["Gerar um link", "Entrar na sua conta Shopee e preencher o formulário", "Esperar o pagamento", "Abrir uma loja"], 1, "Você entra na conta, preenche o formulário, confirma o e-mail e informa seus canais."),
    q("Para que serve o código de verificação enviado por e-mail na inscrição?", ["Para receber a comissão", "Para confirmar o seu e-mail no formulário", "Para gerar links", "Para pagar uma taxa"], 1, "O código confirma o e-mail informado."),
    q("O que deve acontecer antes de divulgar links?", ["Nada, é só divulgar", "A inscrição ser aprovada pela equipe", "Pagar uma mensalidade", "Ter 10 mil seguidores"], 1, "Você só divulga links depois de aprovado."),
    q("Qual atitude é recomendada se a inscrição não for aprovada?", ["Criar várias contas", "Corrigir o perfil e os dados e usar a Central de Ajuda", "Usar dados de outra pessoa", "Desistir sem ler o e-mail"], 1, "Corrija o que for possível e tire dúvidas pelos canais oficiais."),
    q("Um tênis de R$ 200 com comissão total de 10% rende quanto?", ["R$ 2", "R$ 10", "R$ 20", "R$ 200"], 2, "10% de 200 = R$ 20."),
    q("Qual é o valor mínimo de comissão para receber, segundo o Blog da Shopee?", ["R$ 5", "R$ 30", "R$ 100", "Não existe mínimo"], 1, "É necessário ter o mínimo de R$ 30 em comissão."),
    q("Quais dados da pessoa física devem estar iguais aos do eSocial?", ["Cor favorita e apelido", "Nome completo, CPF, PIS e data de nascimento", "Só o telefone", "Só o e-mail"], 1, "O Blog da Shopee pede que os dados fiscais e bancários batam com o eSocial."),
    q("O que é retido do pagamento da pessoa física?", ["Nada", "11% de INSS e imposto de renda progressivo", "Só 50% da comissão", "Uma taxa fixa de R$ 1"], 1, "Há retenção de INSS (11%) e IRRF progressivo."),
    q("Qual a função da nota fiscal para o afiliado PJ?", ["Decoração", "É necessária para a Shopee pagar a comissão", "Aumenta a comissão", "É opcional"], 1, "A comissão do afiliado PJ só é paga após a emissão da nota fiscal."),
    q("Por que informar a data em que você conferiu preço ou campanha?", ["Porque preços e campanhas mudam rápido", "Porque aumenta a comissão", "Porque o painel exige", "Porque a Shopee cobra"], 0, "A data mostra que a informação foi checada e evita enganar quem vê depois."),
    q("Muitos cliques e poucos pedidos indicam que:", ["O link está bloqueado para sempre", "O conteúdo atrai, mas o produto ou o preço não convence", "A comissão é zero", "O painel está com erro"], 1, "Há interesse, mas a oferta não está convencendo."),
    q("Qual prática pode levar ao bloqueio da conta?", ["Avisar que o link é de afiliado", "Gerar cliques falsos ou usar robôs", "Atualizar posts antigos", "Ler os Termos"], 1, "Tráfego artificial é monitorado e pode causar perda de comissão e bloqueio."),
    q("Quem já vende na Shopee pode ser afiliado?", ["Nunca", "Pode, segundo fontes de mercado, mas confira os Termos", "Só se pagar uma taxa", "Só com CNPJ"], 1, "Fontes indicam que é possível. Os Termos têm a palavra final."),
    q("Qual deve ser a meta dos primeiros 30 dias?", ["Ficar rico", "A primeira venda e o aprendizado", "Cadastrar várias contas", "Divulgar sem medir"], 1, "No começo o objetivo é aprender o que funciona e conseguir a primeira venda."),
  ],
};

export default curso;