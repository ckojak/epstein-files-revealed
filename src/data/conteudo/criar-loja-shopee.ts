// NOVO ARQUIVO: src/data/conteudo/criar-loja-shopee.ts
// Curso "Como criar sua loja na Shopee" (nível avançado, com cálculos).
// Dados conferidos em 29/11/2026 em fontes de mercado que reproduzem a Central de Educação do Vendedor Shopee. As tabelas divergem entre fontes: confirme sempre na Central do Vendedor.
import type { AulaConteudo, Bloco, ConteudoCurso, Questao } from "@/data/conteudo";

const q = (pergunta: string, opcoes: string[], correta: number, explicacao: string): Questao => ({ pergunta, opcoes, correta, explicacao });
const p = (texto: string): Bloco => ({ t: "p", texto });
const h = (texto: string): Bloco => ({ t: "titulo", texto });
const ul = (...itens: string[]): Bloco => ({ t: "lista", itens });
const ol = (...itens: string[]): Bloco => ({ t: "passos", itens });
const dica = (texto: string): Bloco => ({ t: "dica", texto });
const aviso = (texto: string): Bloco => ({ t: "atencao", texto });
const aula = (objetivo: string, blocos: Bloco[], resumo: string[]): AulaConteudo => ({ objetivo, blocos, resumo });

const AVISO = "Taxas e regras da Shopee mudam com frequência (houve mudanças em 1º/03 e 1º/10/2026). Os valores desta aula foram conferidos em 29/11/2026 em fontes de mercado, e as tabelas divergem entre elas. Confirme na Central do Vendedor antes de precificar.";
const TABELA = "Tabela citada (vendedor CNPJ, vigente desde 1º/10/2026, segundo fonte de mercado): até R$ 79,99 = 20% + R$ 4,50 por item; de R$ 80 a R$ 99,99 = 14% + R$ 16; de R$ 100 a R$ 199,99 = 14% + R$ 20. Faixas mais altas existem, com taxa fixa maior.";

const curso: ConteudoCurso = {
  atualizadoEm: "2026-11-29",
  aulas: {
    // ---------- MÓDULO 1: Antes de começar ----------
    "1-1": aula("Entender o fluxo completo de uma venda na Shopee e o que a plataforma exige de você.", [
      p("A Shopee é um marketplace: você anuncia, o comprador paga dentro da plataforma e a Shopee cuida do pagamento. Seu trabalho é manter o anúncio correto, ter estoque, preparar o pedido no prazo e enviar."),
      h("O caminho de um pedido"),
      ol("O comprador encontra seu anúncio e paga na Shopee.", "Você recebe o pedido na Central do Vendedor e prepara o produto.", "Você envia no prazo, com a etiqueta gerada pela plataforma.", "O produto é entregue e o pedido é concluído.", "A Shopee libera o valor, já descontadas as taxas."),
      p("Fontes de mercado indicam que, desde 1º de março de 2026, o Programa de Frete Grátis passou a valer para todos os vendedores, e que a comissão já inclui a taxa de transação e o custo desse programa."),
      h("O que a Shopee cobra de resultado"),
      ul("Anúncios corretos: o produto enviado deve ser o que está na página.", "Prazo: pedido preparado e enviado dentro do limite.", "Atendimento: mensagens respondidas e problemas resolvidos."),
      aviso(AVISO),
    ], ["Venda = anúncio, pagamento na plataforma, envio no prazo e liberação do valor", "Frete grátis obrigatório desde março de 2026, segundo fontes", "Prazo e atendimento pesam na sua reputação"]),

    "1-2": aula("Decidir entre vender como CPF ou como CNPJ (MEI) com base em números, e não em achismo.", [
      p("A Shopee aceita os dois tipos. A escolha muda taxas, regras fiscais e o que você pode fazer com a loja."),
      h("CPF"),
      ul("Cadastro mais simples, bom para testar a ideia com poucos produtos.", "Sem emissão de nota fiscal.", "Fontes de mercado citam R$ 3 a mais por item para quem passa de 450 pedidos em 90 dias.", "Vender de forma habitual e crescente como pessoa física gera risco fiscal: a lei olha a habitualidade, não só o valor."),
      h("CNPJ (MEI ou empresa)"),
      ul("Permite emitir nota fiscal e vender também para empresas.", "O MEI tem limite de faturamento de R$ 81.000 por ano (R$ 6.750 por mês, em média), com tolerância de 20%, segundo fonte contábil de 2026.", "Passar do limite sem migrar de regime pode gerar cobrança retroativa de impostos."),
      h("Regra prática"),
      p("Teste com CPF e poucos produtos. Quando as vendas ficarem recorrentes, ou se aproximarem de 450 pedidos em 90 dias, formalize. Converse com um contador antes de decidir."),
      aviso("Esta aula não substitui orientação contábil. Regras fiscais mudam por estado e município."),
    ], ["CPF serve para testar; CNPJ serve para crescer com segurança", "Limite do MEI: R$ 81.000 por ano", "Habitualidade é o que pesa para a Receita"]),

    "1-3": aula("Montar o checklist completo antes de abrir a conta e evitar travas na aprovação.", [
      h("Documentos e dados"),
      ul("Celular válido, que receba o código de confirmação.", "E-mail que você acessa.", "CPF, ou CNPJ e dados do responsável.", "Documento de identidade em boas condições.", "Conta bancária na mesma titularidade da loja.", "Endereço de onde os pedidos serão enviados."),
      h("Produto e operação"),
      ul("Fotos reais de todos os produtos.", "Peso e medidas da embalagem fechada.", "Estoque físico contado, não estimado.", "Preço de custo, com a nota de compra se houver.", "Embalagem pronta (caixa, fita, plástico bolha)."),
      dica("Faça a conta de 3 produtos no papel antes de cadastrar. Se o lucro depois das taxas for pequeno demais, troque o produto antes de gastar tempo."),
    ], ["Dados pessoais e bancários na mesma titularidade", "Peso e medidas reais para o frete", "Conta de lucro feita antes do cadastro"]),

    "1-4": aula("Calcular as taxas da Shopee em reais, entendendo as faixas de preço e o efeito da taxa fixa.", [
      p("Fontes de mercado descrevem uma estrutura em faixas de preço, com percentual e valor fixo por item. A taxa fixa é cobrada por unidade vendida, e a comissão incide sobre o valor do produto, sem o frete."),
      ul(TABELA),
      aviso("Fontes divergem. Algumas citam tabela diferente para vendedor CPF. Use a Central de Educação do Vendedor como referência final. " + AVISO),
      h("Exercício 1: item de R$ 50"),
      p("20% de R$ 50 = R$ 10,00, mais R$ 4,50 de taxa fixa = R$ 14,50. Sobram R$ 35,50 antes do custo do produto e dos impostos."),
      h("Exercício 2: três unidades de R$ 30 no mesmo pedido"),
      p("Cada unidade paga 20% (R$ 6,00) mais R$ 4,50, ou seja, R$ 10,50. Três unidades pagam R$ 31,50 sobre um pedido de R$ 90,00, ou 35% do valor."),
      h("Exercício 3: o degrau de R$ 80"),
      p("R$ 79,90: 20% = R$ 15,98 + R$ 4,50 = R$ 20,48 de taxa. R$ 80,00: 14% = R$ 11,20 + R$ 16 = R$ 27,20 de taxa. Ao cruzar a faixa, a taxa em reais sobe."),
      dica("Em itens abaixo de R$ 9, fonte de mercado cita taxa fixa de metade do preço. Produto muito barato quase nunca compensa."),
    ], ["Taxa = percentual da faixa + valor fixo por item", "Cada unidade do pedido paga a sua taxa fixa", "Cruzar uma faixa de preço muda a taxa em reais"]),

    // ---------- MÓDULO 2: Cadastro da loja ----------
    "2-1": aula("Criar a conta de vendedor e confirmar o telefone sem erros que travam o cadastro.", [
      ol("Acesse a Central do Vendedor da Shopee pelo site ou pelo aplicativo.", "Escolha cadastrar-se como vendedor.", "Informe um celular válido e digite o código recebido por mensagem.", "Crie a senha e informe o e-mail.", "Preencha o nome da loja e os dados de envio.", "Escolha se a loja é pessoa física ou jurídica e envie os dados pedidos."),
      h("Erros comuns"),
      ul("Número de celular de outra pessoa ou sem sinal para receber o código.", "Nome da loja com marca de terceiros, como se fosse oficial.", "Endereço incompleto ou diferente do documento.", "Criar uma segunda conta depois de um problema, em vez de corrigir a primeira."),
      aviso("Nomes de botões e ordem das telas mudam. Se a tela estiver diferente, procure a opção de cadastro de vendedor."),
    ], ["Celular válido e código digitado corretamente", "Dados iguais aos documentos", "Não crie contas duplicadas"]),

    "2-2": aula("Diferenciar a loja pessoal (CPF) da loja empresarial (CNPJ) e preencher cada uma corretamente.", [
      h("Loja pessoal (CPF)"),
      ul("Nome completo e CPF iguais ao documento.", "Endereço do remetente.", "Conta bancária no seu nome."),
      h("Loja empresarial (CNPJ)"),
      ul("CNPJ ativo e dados da empresa iguais aos da Receita Federal.", "Dados do responsável legal.", "Conta bancária no nome da empresa, em geral."),
      p("Divergência de nome, endereço ou número entre o cadastro e os documentos é uma causa clássica de bloqueio de verificação. Confira letra por letra."),
      dica("Se você é MEI, consulte o Cartão CNPJ e use exatamente a razão social e o endereço que aparecem nele."),
    ], ["CPF: dados pessoais idênticos ao documento", "CNPJ: dados idênticos ao Cartão CNPJ", "Divergências travam a verificação"]),

    "2-3": aula("Configurar o recebimento com a conta bancária correta.", [
      p("A regra de ouro é a mesma titularidade: o dono da loja deve ser o dono da conta que recebe."),
      ul("Loja CPF: conta em nome da pessoa que está cadastrada.", "Loja CNPJ: conta em nome da empresa. Confira na Central de Ajuda se a Shopee aceita o tipo de conta que você tem.", "Dados digitados sem erro: banco, agência, conta e dígito."),
      aviso("Conta de terceiros, de familiar ou de outro CPF costuma impedir o saque e pode bloquear o saldo. Resolver depois custa mais caro que acertar agora."),
      dica("Faça um teste com valor pequeno assim que o primeiro pedido for concluído, para confirmar que o saque funciona."),
    ], ["Mesma titularidade entre loja e conta", "Confira banco, agência e conta", "Evite conta de terceiros"]),

    "2-4": aula("Planejar a conversão de CPF para CNPJ sem perder pedidos e sem criar contas duplicadas.", [
      ol("Abra o MEI ou a empresa e confirme que o CNPJ está ativo.", "Conclua os pedidos em andamento da loja atual.", "Procure, na Central de Ajuda da Shopee, como alterar o tipo de conta ou o que a plataforma pede para a mudança.", "Atualize os dados fiscais e a conta bancária para o nome da empresa.", "Confira anúncios, preços e taxas, porque a tabela do CNPJ pode ser diferente."),
      aviso("Não sabemos se a sua loja poderá ser convertida ou se será preciso um novo cadastro: isso muda com a política da plataforma. Pergunte ao suporte antes de criar outra conta."),
      p("Depois da conversão, recalcule a margem de cada produto. A mudança de tipo de conta altera taxa fixa e obrigações fiscais."),
    ], ["Conclua pedidos antes de migrar", "Pergunte ao suporte como converter", "Recalcule as margens depois da mudança"]),

    // ---------- MÓDULO 3: Montando a loja ----------
    "3-1": aula("Montar um perfil de loja que passa confiança no primeiro olhar.", [
      ul("Nome curto, fácil de lembrar e sem marca de terceiros.", "Logo quadrado, legível no celular.", "Banner com a proposta da loja: o que você vende e para quem.", "Descrição com o que você oferece, prazo de preparo e como atender.", "Fotos de produtos com padrão visual consistente."),
      p("O comprador decide em segundos. Loja com cara de abandono ou de cópia perde vendas mesmo com preço bom."),
      aviso("Não use as palavras “oficial” ou “autorizada” sem ter autorização da marca."),
    ], ["Nome, logo e banner transmitem confiança", "Descrição clara do que você vende", "Nunca finja ser loja oficial"]),

    "3-2": aula("Cadastrar o primeiro produto com todos os campos que influenciam busca e frete.", [
      ol("Escolha a categoria correta: categoria errada reduz a visibilidade.", "Escreva título e descrição (veja a próxima aula).", "Preencha os atributos (marca, material, cor, voltagem, etc.).", "Crie variações reais, como cor e tamanho, com estoque de cada uma.", "Defina preço e estoque que você realmente tem.", "Informe peso e dimensões da embalagem fechada.", "Informe o prazo de preparo e salve."),
      aviso("Peso e medidas errados geram problemas de frete e de penalidade. Pese a caixa pronta, não o produto sozinho."),
      dica("Cadastre o estoque real. Vender o que você não tem leva a cancelamentos, que prejudicam a reputação."),
    ], ["Categoria e atributos corretos ajudam a ser encontrado", "Peso e medidas da embalagem pronta", "Estoque real, sem inventar"]),

    "3-3": aula("Escrever título, fotos e descrição que convertem sem enganar o comprador.", [
      h("Título"),
      p("Estrutura: produto + característica principal + modelo ou tamanho + uso. Exemplo ruim: “LINDO OFERTA BARATO PROMOÇÃO FRETE GRÁTIS”. Exemplo bom: “Garrafa Térmica Inox 1 Litro com Tampa Rosqueável Mantém Gelado 24h”, se for verdade."),
      h("Fotos"),
      ul("Primeira foto com fundo limpo e produto inteiro.", "Pelo menos 5 imagens: frente, lateral, detalhe, em uso e escala.", "Luz natural e sem reflexo."),
      h("Descrição"),
      ul("Para que serve e para quem.", "Medidas, material, cores e conteúdo da embalagem.", "O que não está incluso (por exemplo, pilhas).", "Garantia e cuidados."),
      aviso("Prometer prazo, certificação ou desempenho que o produto não tem gera devolução, reclamação e punição."),
    ], ["Título com produto, característica e uso", "Fotos reais em várias situações", "Descrição completa e verdadeira"]),

    "3-4": aula("Calcular o preço mínimo e a margem usando a fórmula correta.", [
      p("Fórmula: Preço = (custo + taxa fixa) ÷ (1 − comissão − imposto − margem desejada). Todos os percentuais entram como decimais."),
      h("Exemplo A"),
      p("Custo com embalagem R$ 32, faixa até R$ 79,99 (20% + R$ 4,50), sem imposto, margem de 15%. Preço = (32 + 4,50) ÷ (1 − 0,20 − 0,15) = 36,50 ÷ 0,65 = R$ 56,15."),
      h("Exemplo B: a armadilha da faixa"),
      p("Custo R$ 60, margem 15%. Testando a faixa de R$ 80 a R$ 99,99 (14% + R$ 16): (60 + 16) ÷ 0,71 = R$ 107,04, valor fora da faixa. Então refaça na faixa de R$ 100 a R$ 199,99 (14% + R$ 20): (60 + 20) ÷ 0,71 = R$ 112,68, que está na faixa. Esse é o preço correto."),
      p("Regra: depois de calcular, sempre confira se o preço resultante pertence à faixa que você usou."),
      dica("Kits aumentam o ticket e pagam a taxa fixa uma vez por unidade vendida do anúncio, não por peça dentro dele. Isso pode melhorar a margem."),
      aviso(AVISO),
    ], ["Preço = (custo + taxa fixa) ÷ (1 − comissão − imposto − margem)", "Sempre confira se o preço cai na faixa usada", "Kits podem diluir a taxa fixa"]),

    // ---------- MÓDULO 4: Envio e recebimento ----------
    "4-1": aula("Configurar o envio com prazos realistas e embalagem correta.", [
      ul("Siga as opções de envio disponíveis na Central do Vendedor, que geram a etiqueta do pedido.", "Defina um prazo de preparo que você cumpra com folga, incluindo fins de semana e picos de campanha.", "Embale para proteger: caixa firme, enchimento, fita e etiqueta bem presa.", "Poste ou deixe pronto para coleta dentro do prazo."),
      aviso("Atrasos e cancelamentos por falta de estoque costumam gerar penalidades de reputação. Prometer prazo curto demais é o erro mais comum de iniciante."),
      dica("Tenha uma rotina fixa: horário para ver pedidos, horário para embalar e horário para postar."),
    ], ["Prazo que você consegue cumprir", "Embalagem protege e a etiqueta fica legível", "Rotina fixa evita atraso"]),

    "4-2": aula("Atender pedidos, devoluções e reclamações sem prejudicar a loja.", [
      ul("Responda o chat rápido e com educação, mesmo para dúvidas simples.", "Resolva o problema antes de discutir culpa.", "Peça fotos quando o produto chegar com defeito, e guarde as conversas.", "Fontes de mercado indicam que a comissão não é cobrada em pedidos cancelados ou devolvidos quando o produto volta ao vendedor."),
      aviso("Não leve o cliente para fora da plataforma (por exemplo, para o WhatsApp) para fechar a venda. Isso costuma ir contra as regras do marketplace."),
      dica("Responda sempre com o nome do produto e o número do pedido, para evitar confusão."),
    ], ["Atendimento rápido e educado", "Guarde provas das conversas", "Não leve o cliente para fora da plataforma"]),

    "4-3": aula("Entender quando o dinheiro cai e como conferir o extrato.", [
      p("O valor da venda é liberado depois que o pedido é concluído, já descontadas as taxas. O prazo e o método de saque ficam na Central do Vendedor e podem mudar."),
      h("Extrato de um pedido de R$ 100 (exemplo)"),
      ul("Valor do produto: R$ 100,00", "Comissão de 14%: − R$ 14,00", "Taxa fixa da faixa: − R$ 20,00", "Valor liberado: R$ 66,00 (antes do seu custo e dos impostos)"),
      ul("Confira o extrato de cada pedido.", "Saque para a conta cadastrada, na mesma titularidade.", "Guarde um controle próprio de entradas e custos."),
      aviso(AVISO),
    ], ["Dinheiro liberado após a conclusão do pedido", "Confira o extrato item a item", "Saque só para conta da mesma titularidade"]),

    "4-4": aula("Entender quando a nota fiscal entra em jogo e o que perguntar ao contador.", [
      ul("Vendedor CPF não emite nota fiscal.", "Vendedor CNPJ pode ter obrigação de emitir, dependendo do cliente (empresa ou consumidor), do produto e das regras do estado e do município.", "Clientes empresas costumam exigir nota.", "Há marketplaces que oferecem emissor integrado ou integram com sistemas de nota."),
      h("Perguntas para o contador"),
      ul("Preciso emitir nota para consumidor final no meu caso?", "Preciso de inscrição estadual ou certificado digital?", "Como declarar o faturamento mensal do MEI?"),
      aviso("Esta aula não substitui orientação contábil. As regras mudam por estado, município e tipo de empresa."),
    ], ["CPF não emite nota", "Obrigação para CNPJ depende do caso", "Pergunte ao contador antes de crescer"]),

    // ---------- MÓDULO 5: Crescimento ----------
    "5-1": aula("Entrar em campanhas e usar cupons sem destruir a margem.", [
      p("A Shopee faz campanhas com datas especiais, e participar traz visibilidade. O risco é dar desconto sem recalcular a taxa."),
      h("O efeito do degrau (com números)"),
      p("R$ 85,00: 14% = R$ 11,90 + R$ 16 = R$ 27,90 de taxa; sobram R$ 57,10. R$ 79,90: 20% = R$ 15,98 + R$ 4,50 = R$ 20,48 de taxa; sobram R$ 59,42. O produto de R$ 79,90 deixa mais dinheiro para você, mesmo mais barato, segundo a tabela citada."),
      ul("Antes de qualquer campanha, recalcule taxa e margem com o novo preço.", "Fonte de mercado indica que cupons da própria loja podem alterar a base de cálculo da taxa, e que cupons da plataforma não. Confirme nas regras da campanha.", "Não entre em campanha com produto sem estoque suficiente."),
      aviso(AVISO),
    ], ["Recalcule a margem antes de dar desconto", "O degrau de R$ 80 pode favorecer preço menor", "Estoque suficiente para campanha"]),

    "5-2": aula("Usar métricas e reputação para decidir o que melhorar.", [
      h("Funil"),
      ul("Visitas: quantas pessoas viram o anúncio.", "Pedidos: quantas compraram.", "Conversão = pedidos ÷ visitas × 100. Exemplo: 40 pedidos em 2.000 visitas = 2%."),
      h("O que diagnosticar"),
      ul("Muitas visitas e pouca conversão: preço, fotos ou descrição fracos.", "Poucas visitas: título e categoria pouco otimizados.", "Muitos cancelamentos ou atrasos: problema de estoque ou de rotina.", "Avaliações ruins: olhe o texto delas, que mostra o defeito real."),
      dica("Mude uma coisa por vez, por exemplo só as fotos, para saber o que fez diferença."),
    ], ["Conversão = pedidos ÷ visitas × 100", "Cada sintoma aponta uma causa", "Mude uma variável por vez"]),

    "5-3": aula("Entender como funciona vender sem estoque e quais são os riscos.", [
      p("Na venda sem estoque, você anuncia o produto, e só depois da venda compra do fornecedor e envia ao cliente. Você continua sendo o responsável perante a Shopee e o comprador."),
      h("Riscos reais"),
      ul("Fornecedor sem estoque: você precisa cancelar, e isso pesa na sua reputação.", "Prazo do fornecedor mais lento que o prazo prometido.", "Qualidade que você nunca viu.", "Margem apertada, porque a taxa fixa e a comissão consomem o preço."),
      h("Como reduzir o risco"),
      ul("Peça amostra antes de vender.", "Escolha fornecedor com estoque confirmado e prazo por escrito.", "Teste com poucos produtos.", "Confirme se o fornecedor envia com o seu nome como remetente, se isso for exigido."),
      aviso("Não existe lucro garantido. Vender sem estoque exige planejamento e controle."),
    ], ["Você responde pelo produto mesmo sem estoque", "Fornecedor sem estoque derruba a reputação", "Teste com poucos produtos e amostras"]),

    "5-4": aula("Sair com um plano de 30 dias, com metas verificáveis.", [
      ol("Semana 1: escolha de 5 a 10 produtos, faça as contas de margem de cada um e abra a loja.", "Semana 2: cadastre os produtos com fotos boas, atributos completos e peso real.", "Semana 3: acompanhe visitas e conversão, ajuste títulos e fotos dos que não vendem.", "Semana 4: faça o primeiro fechamento: faturamento, taxas, custo e lucro de cada produto, e decida o que manter."),
      dica("A meta do primeiro mês é entregar bem os primeiros pedidos e aprender, não faturar alto."),
      aviso("O curso não garante vendas nem lucro."),
    ], ["Semana 1: contas e abertura", "Semanas 2 e 3: cadastro e ajustes", "Semana 4: fechamento e decisão"]),
  },

  simulado1: [
    q("Pela tabela citada (CNPJ, até R$ 79,99: 20% + R$ 4,50), quanto a Shopee cobra em um item de R$ 50?", ["R$ 10,00", "R$ 14,50", "R$ 9,50", "R$ 19,00"], 1, "20% de 50 = R$ 10,00, mais R$ 4,50 de taxa fixa = R$ 14,50."),
    q("Um pedido tem 3 unidades de R$ 30, cada uma na faixa de 20% + R$ 4,50. Qual o total de taxas?", ["R$ 10,50", "R$ 15,00", "R$ 31,50", "R$ 22,50"], 2, "Cada unidade paga R$ 6,00 + R$ 4,50 = R$ 10,50. Três unidades = R$ 31,50."),
    q("Qual taxa total é maior segundo a tabela citada: item de R$ 79,90 ou item de R$ 80,00?", ["R$ 79,90, porque o percentual é maior", "R$ 80,00, porque a taxa fixa é de R$ 16", "Iguais", "Depende só da categoria"], 1, "R$ 79,90 paga R$ 20,48 e R$ 80,00 paga R$ 27,20."),
    q("Custo de R$ 32 (com embalagem), margem de 15%, sem imposto, faixa de 20% + R$ 4,50. Qual o preço mínimo?", ["R$ 48,00", "R$ 52,00", "R$ 56,15", "R$ 62,50"], 2, "(32 + 4,50) ÷ (1 − 0,20 − 0,15) = 36,50 ÷ 0,65 = R$ 56,15."),
    q("Você calculou o preço com a faixa de 14% + R$ 16 e deu R$ 107,04. O que fazer?", ["Manter R$ 107,04", "Refazer na faixa de R$ 100 a R$ 199,99, porque o preço saiu da faixa usada", "Arredondar para R$ 80", "Ignorar a taxa fixa"], 1, "O resultado não pertence à faixa de R$ 80 a R$ 99,99. Refaça na faixa correta."),
    q("Qual conta bancária deve receber os valores da loja?", ["Qualquer conta de familiar", "Conta com a mesma titularidade da loja", "A conta de quem tem mais saldo", "Uma conta de terceiro de confiança"], 1, "Mesma titularidade evita bloqueio de saque."),
  ],

  simulado2: [
    q("Um item de R$ 100 paga 14% + R$ 20 de taxa fixa. Quanto sobra antes do custo e dos impostos?", ["R$ 66,00", "R$ 86,00", "R$ 80,00", "R$ 14,00"], 0, "100 − 14 − 20 = R$ 66,00."),
    q("Seu anúncio teve 2.000 visitas e 40 pedidos. Qual a conversão?", ["0,2%", "2%", "20%", "4%"], 1, "40 ÷ 2.000 = 0,02 = 2%."),
    q("Qual deixa mais dinheiro na tabela citada: vender a R$ 85,00 (14% + R$ 16) ou a R$ 79,90 (20% + R$ 4,50)?", ["R$ 85,00, sempre", "R$ 79,90, porque sobram R$ 59,42 contra R$ 57,10", "Dá no mesmo", "Nenhum, as taxas são iguais"], 1, "R$ 85 − R$ 27,90 = R$ 57,10. R$ 79,90 − R$ 20,48 = R$ 59,42."),
    q("Qual é o maior risco da venda sem estoque?", ["O fornecedor ficar sem produto e você precisar cancelar", "Não pagar impostos", "Ter estoque demais", "Ganhar muito dinheiro"], 0, "O cancelamento prejudica a reputação e o cliente."),
    q("Antes de entrar em uma campanha com desconto, o correto é:", ["Aceitar qualquer desconto", "Recalcular taxa e margem com o novo preço, observando a faixa", "Aumentar o preço antes", "Tirar as fotos do anúncio"], 1, "O novo preço pode mudar a faixa e a taxa em reais."),
    q("Qual atitude pode ferir as regras do marketplace?", ["Responder o cliente no chat da plataforma", "Levar o cliente para outro canal para fechar a venda", "Guardar fotos do defeito", "Cadastrar peso real"], 1, "Levar a negociação para fora da plataforma costuma ser proibido."),
  ],

  prova: [
    q("Por que dizer que o MEI deve acompanhar o limite de R$ 81.000 por ano?", ["Porque é só uma dica", "Porque ultrapassar sem migrar pode gerar cobrança retroativa de impostos", "Porque o limite não existe", "Porque a Shopee bloqueia a loja"], 1, "Passar do limite sem migrar de regime pode gerar tributos retroativos."),
    q("Qual a relação entre taxa fixa e produto barato?", ["A taxa fixa pesa mais no ticket baixo", "A taxa fixa some em produto barato", "Produto barato paga menos sempre", "Não existe relação"], 0, "A taxa fixa em reais consome fatia grande de produtos baratos."),
    q("O que fontes de mercado citam para vendedor CPF com mais de 450 pedidos em 90 dias?", ["Isenção total de taxas", "R$ 3 adicionais por item", "Obrigação de abrir loja física", "Nada muda"], 1, "Há acréscimo de R$ 3 por item para esse perfil, segundo as fontes."),
    q("Qual prática é correta ao cadastrar um produto?", ["Informar peso e medidas da embalagem fechada", "Inventar o estoque", "Usar categoria aleatória", "Esconder atributos"], 0, "Peso e medidas reais evitam problemas de frete e de penalidade."),
    q("O que é um título bom para anúncio?", ["Todas as palavras em maiúsculo, com muitas promessas", "Produto, característica principal, modelo e uso", "Só o nome da marca", "Uma frase de efeito sem o produto"], 1, "O título deve descrever o produto com clareza e sem exageros."),
    q("Custo de R$ 60, margem de 15% e faixa de 14% + R$ 20. Qual o preço?", ["R$ 107,04", "R$ 112,68", "R$ 95,00", "R$ 100,00"], 1, "(60 + 20) ÷ 0,71 = R$ 112,68, que pertence à faixa de R$ 100 a R$ 199,99."),
    q("Por que cadastrar estoque real é essencial?", ["Para parecer maior", "Para evitar cancelamentos que prejudicam a reputação", "Porque a Shopee exige estoque infinito", "Porque o estoque define o preço"], 1, "Vender o que não existe gera cancelamento e penalidade."),
    q("Qual a causa de bloqueio de verificação listada no curso?", ["Divergência entre dados do cadastro e documentos", "Usar o celular pessoal", "Ter foto no perfil", "Ter muitos produtos"], 0, "Nome, endereço e número divergentes são causas clássicas."),
    q("Na conversão de CPF para CNPJ, o mais seguro é:", ["Criar outra conta sem avisar ninguém", "Concluir pedidos pendentes e consultar o suporte sobre o procedimento", "Apagar todos os anúncios", "Mudar só o nome da loja"], 1, "Evite contas duplicadas e confirme o procedimento com o suporte."),
    q("Um pedido de R$ 90 com 3 itens de R$ 30 paga que percentual de taxas na faixa de 20% + R$ 4,50?", ["20%", "25%", "35%", "50%"], 2, "R$ 31,50 ÷ R$ 90 = 35%."),
    q("Qual é o efeito do Programa de Frete Grátis, segundo fontes de mercado?", ["Torna o frete pago pelo comprador", "Já está incluído na comissão e passou a valer para todos desde março de 2026", "É opcional e custa à parte para todos", "Não existe mais"], 1, "A comissão já inclui o programa, segundo as fontes citadas."),
    q("Qual métrica indica problema de conversão?", ["Muitas visitas e poucos pedidos", "Poucas visitas e muitos pedidos", "Muitos pedidos e muita avaliação positiva", "Zero cancelamentos"], 0, "Há interesse, mas algo no anúncio não convence."),
    q("O que fazer se um cliente receber produto com defeito?", ["Ignorar", "Pedir fotos, guardar a conversa e resolver pela plataforma", "Pedir para o cliente pagar outro frete", "Bloquear o cliente"], 1, "Resolver pela plataforma, com provas, protege a loja."),
    q("Quando a nota fiscal costuma ser exigida de um CNPJ?", ["Nunca", "Sempre, em qualquer venda", "Depende do cliente, do produto e das regras locais; consulte um contador", "Só se vender acima de R$ 1 milhão"], 2, "A obrigação varia: peça orientação contábil."),
    q("Qual a melhor meta do primeiro mês?", ["Faturar alto", "Entregar bem os primeiros pedidos e aprender", "Abrir várias lojas", "Dar o menor preço possível"], 1, "O primeiro mês serve para aprender e construir reputação."),
    q("Qual cálculo está certo para o preço mínimo?", ["Custo × 2", "(custo + taxa fixa) ÷ (1 − comissão − imposto − margem)", "Custo + 10%", "Taxa fixa ÷ custo"], 1, "Essa é a fórmula que considera todas as taxas e a margem desejada."),
  ],
};

export default curso;
