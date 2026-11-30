export type Bloco =
  | { t: 'p' | 'titulo' | 'dica' | 'atencao'; texto: string }
  | { t: 'lista' | 'passos'; itens: string[] };

export type AulaConteudo = {
  objetivo: string;
  blocos: Bloco[];
  resumo: string[];
};

export type Questao = {
  pergunta: string;
  opcoes: string[];
  correta: number;
  explicacao: string;
};

export type ConteudoCurso = {
  atualizadoEm: string;
  aulas: Record<string, AulaConteudo>;
  simulado1: Questao[];
  simulado2: Questao[];
  prova: Questao[];
};