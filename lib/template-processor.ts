// Campos que são preenchidos automaticamente
const CAMPOS_AUTOMATICOS = ["local", "dia", "mes", "ano"];

/**
 * Extrai todos os placeholders de um template
 * @param template String do template contendo placeholders no formato {{nome}}
 * @param incluirAutomaticos Se false, exclui campos automáticos (data, local)
 * @returns Array com nomes dos placeholders encontrados
 */
export function extrairPlaceholders(
  template: string,
  incluirAutomaticos: boolean = false
): string[] {
  const regex = /\{\{([^}]+)\}\}/g;
  const placeholders: string[] = [];
  let match;

  while ((match = regex.exec(template)) !== null) {
    const placeholder = match[1].trim();
    
    // Pular campos automáticos se especificado
    if (!incluirAutomaticos && CAMPOS_AUTOMATICOS.includes(placeholder)) {
      continue;
    }
    
    if (!placeholders.includes(placeholder)) {
      placeholders.push(placeholder);
    }
  }

  return placeholders;
}

/**
 * Injeta dados automáticos (data e local) nos dados fornecidos
 * @param dados Objeto com valores fornecidos pelo usuário
 * @param localPadrao Local padrão do template (ex: "VOLTA REDONDA")
 * @returns Dados com campos automáticos injetados
 */
export function injetarDadosAutomaticos(
  dados: Record<string, string>,
  localPadrao?: string | null
): Record<string, string> {
  const agora = new Date();
  
  // Meses por extenso
  const meses = [
    "JANEIRO", "FEVEREIRO", "MARÇO", "ABRIL", "MAIO", "JUNHO",
    "JULHO", "AGOSTO", "SETEMBRO", "OUTUBRO", "NOVEMBRO", "DEZEMBRO"
  ];
  
  const dadosCompletos = { ...dados };
  
  // Injetar data atual
  dadosCompletos.dia = agora.getDate().toString().padStart(2, '0');
  dadosCompletos.mes = meses[agora.getMonth()];
  dadosCompletos.ano = agora.getFullYear().toString();
  
  // Injetar local padrão se fornecido
  if (localPadrao) {
    dadosCompletos.local = localPadrao;
  }
  
  return dadosCompletos;
}

/**
 * Processa um template substituindo placeholders pelos valores fornecidos
 * @param template String do template contendo placeholders
 * @param dados Objeto com valores para substituir os placeholders
 * @param localPadrao Local padrão do template (opcional)
 * @returns Template processado com valores substituídos
 */
export function processarTemplate(
  template: string,
  dados: Record<string, string>,
  localPadrao?: string | null
): string {
  // Injetar dados automáticos antes de processar
  const dadosCompletos = injetarDadosAutomaticos(dados, localPadrao);
  
  let resultado = template;

  Object.entries(dadosCompletos).forEach(([chave, valor]) => {
    const placeholder = `{{${chave}}}`;
    resultado = resultado.replaceAll(placeholder, valor);
  });

  return resultado;
}

/**
 * Valida se todos os placeholders obrigatórios foram preenchidos
 * @param placeholders Array com nomes dos placeholders do template
 * @param dados Objeto com valores fornecidos
 * @returns true se todos os campos foram preenchidos, false caso contrário
 */
export function validarDados(
  placeholders: string[],
  dados: Record<string, string>
): boolean {
  return placeholders.every((placeholder) => {
    const valor = dados[placeholder];
    return valor !== undefined && valor !== null && valor.trim() !== "";
  });
}

/**
 * Identifica placeholders que estão faltando nos dados fornecidos
 * @param placeholders Array com nomes dos placeholders do template
 * @param dados Objeto com valores fornecidos
 * @returns Array com nomes dos placeholders não preenchidos
 */
export function placeholdersFaltando(
  placeholders: string[],
  dados: Record<string, string>
): string[] {
  return placeholders.filter((placeholder) => {
    const valor = dados[placeholder];
    return valor === undefined || valor === null || valor.trim() === "";
  });
}

/**
 * Converte nome de placeholder para label amigável
 * @param placeholder Nome do placeholder (ex: "nome_completo")
 * @returns Label formatada (ex: "Nome Completo")
 */
export function formatarLabelPlaceholder(placeholder: string): string {
  return placeholder
    .split("_")
    .map((palavra) => palavra.charAt(0).toUpperCase() + palavra.slice(1))
    .join(" ");
}
