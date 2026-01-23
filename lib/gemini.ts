import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY não está definida");
}

const ai = new GoogleGenAI({ apiKey });
const GEMINI_MODEL = "gemini-2.5-flash";

// Gera um template de documento baseado em uma descrição
export async function gerarTemplate(descricao: string) {
  const prompt = `
Você é um assistente especializado em criar templates de documentos legais e corporativos.

Baseado na seguinte descrição, crie um template de documento em HTML formatado:

DESCRIÇÃO: ${descricao}

INSTRUÇÕES:
1. Use HTML semântico (<h2>, <p>, <strong>, etc.)
2. Identifique campos dinâmicos e marque-os como {{nome_do_campo}}
3. Use nomes de campos em snake_case (ex: nome_completo, data_nascimento)
4. Mantenha tom formal e profissional
5. Inclua estrutura típica: título, corpo, data, assinatura
6. Retorne APENAS um JSON válido, sem markdown ou explicações

FORMATO DE RESPOSTA (JSON puro):
{
  "titulo": "Título do Template",
  "conteudo": "<html formatado>",
  "campos": ["campo1", "campo2"],
  "descricao_campos": {
    "campo1": "Descrição do que preencher",
    "campo2": "Descrição do que preencher"
  }
}
`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });

    const text = response.text;
    
    if (!text) {
      throw new Error("Resposta vazia da IA");
    }

    // Remover markdown se houver
    let cleanText = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

    // Tentar extrair JSON
    const jsonMatch = cleanText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Resposta da IA não está no formato esperado");
  } catch (error) {
    console.error("Erro ao gerar template:", error);
    throw error;
  }
}

// Melhora o conteúdo de um documento
export async function melhorarConteudo(conteudo: string, tipo: string) {
  const prompt = `
Você é um especialista em redação de documentos ${tipo}.

Melhore o seguinte conteúdo mantendo o mesmo sentido, mas com:
- Linguagem mais formal e profissional
- Estrutura clara
- Termos jurídicos apropriados quando aplicável
- Gramática e ortografia perfeitas

MANTENHA os placeholders {{campo}} exatamente como estão.

CONTEÚDO ORIGINAL:
${conteudo}

Retorne apenas o conteúdo melhorado em HTML, sem explicações ou markdown.
`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Erro ao melhorar conteúdo:", error);
    throw error;
  }
}

// Sugere melhorias para um template
export async function sugerirMelhorias(titulo: string, conteudo: string) {
  const prompt = `
Analise o seguinte template de documento e sugira melhorias:

TÍTULO: ${titulo}

CONTEÚDO:
${conteudo}

Retorne um JSON com:
{
  "sugestoes": [
    {
      "tipo": "estrutura|conteudo|campos|formatacao",
      "descricao": "Descrição da sugestão",
      "exemplo": "Exemplo de como aplicar"
    }
  ]
}
`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });

    const text = response.text;
    
    if (!text) {
      return { sugestoes: [] };
    }

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return { sugestoes: [] };
  } catch (error) {
    console.error("Erro ao sugerir melhorias:", error);
    return { sugestoes: [] };
  }
}

// Extrai campos dinâmicos de um texto
export async function extrairCampos(texto: string) {
  const prompt = `
Analise o seguinte texto e identifique campos que deveriam ser dinâmicos/preenchíveis.

TEXTO:
${texto}

Retorne um JSON com:
{
  "campos": ["campo1", "campo2"],
  "sugestoes": {
    "campo1": {
      "label": "Nome amigável",
      "placeholder": "Exemplo de preenchimento",
      "tipo": "text|email|date|number"
    }
  }
}

Campos típicos: nome_completo, cpf, rg, endereco, cidade, estado, data_nascimento, profissao, etc.
`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });

    const text = response.text;
    
    if (!text) {
      return { campos: [], sugestoes: {} };
    }

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return { campos: [], sugestoes: {} };
  } catch (error) {
    console.error("Erro ao extrair campos:", error);
    return { campos: [], sugestoes: {} };
  }
}

// Extrai dados estruturados de texto livre
export async function extrairDadosEstruturados(
  textoLivre: string,
  camposEsperados: string[]
) {
  const prompt = `
Você é um assistente especializado em extrair dados estruturados de texto livre.

TEXTO FORNECIDO:
${textoLivre}

CAMPOS ESPERADOS:
${camposEsperados.join(", ")}

TAREFA:
1. Extraia os valores para cada campo esperado do texto fornecido
2. Se um campo não estiver presente, tente inferir ou deixe vazio
3. Normalize os valores (capitalize nomes, formatar datas, etc)
4. Corrija erros de digitação óbvios
5. Retorne APENAS um JSON válido, sem markdown ou explicações

FORMATO DE RESPOSTA (JSON puro):
{
  "dados": {
    "campo1": "valor extraído",
    "campo2": "valor extraído"
  },
  "avisos": [
    "Campo X não encontrado no texto",
    "Campo Y foi inferido como..."
  ]
}

REGRAS:
- Nomes devem ser capitalizados corretamente
- CPF e telefone devem manter formatação se houver
- Datas devem ser normalizadas
- UF deve ser sigla maiúscula (ex: RJ, SP)
- Complemento pode ficar vazio se não houver
`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });

    const text = response.text;
    
    if (!text) {
      throw new Error("Resposta vazia da IA");
    }

    // Remover markdown se houver
    let cleanText = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

    // Tentar extrair JSON
    const jsonMatch = cleanText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Resposta da IA não está no formato esperado");
  } catch (error) {
    console.error("Erro ao extrair dados estruturados:", error);
    throw error;
  }
}
