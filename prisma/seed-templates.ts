import { PrismaClient } from "@prisma/client";

export async function seedTemplates(prisma: PrismaClient) {
  console.log("📄 Criando templates padrão...");

  const vitor = await prisma.user.findFirst({
    where: { email: "dev.vitorlucas@gmail.com" },
  });

  if (!vitor) {
    console.error("Usuário 'Vitor Valente' não encontrado para associar templates.");
    return;
  }

  // Template 1: Declaração de Residência e Responsabilidade Financeira
  const templateResidencia = {
    titulo: "Declaração de Residência e Responsabilidade Financeira",
    conteudo: `<h2 style="text-align: center;">DECLARAÇÃO DE RESIDÊNCIA E RESPONSABILIDADE FINANCEIRA</h2>

<p>Eu, {{nome_completo}}, na falta de documentos para comprovação de residência, em conformidade com o disposto na Lei nº 7.115, de 29 de agosto de 1983, declaro, para os devidos fins e sob as penas da lei, que resido e sou domiciliado no endereço informado à empresa contratante.</p>

<p>Declaro ainda que estou contratando o serviço de internet para outra pessoa, assumindo total responsabilidade financeira pelo referido serviço, que será instalado no endereço informado no ato da contratação.</p>

<p>Por ser verdade, firmo a presente declaração para que produza seus efeitos legais, ciente de que a falsidade das informações prestadas pode implicar em sanções civis, administrativas e penais, nos termos do art. 299 do Código Penal.</p>

<p><strong>LOCAL E DATA:</strong></p>
<p>{{local_data}}</p>

<p><strong>ASSINATURA DO DECLARANTE:</strong></p>
<p>{{assinatura}}</p>`,
    imageUrl: null,
    rules: `Template para declaração de residência e responsabilidade financeira.

Este modelo deve ser usado quando:
- For o segundo ponto de instalação
- A pessoa tiver contrato com outra pessoa que não reside na mesma casa

Campos obrigatórios:
- nome_completo: Nome completo do declarante
- local_data: Local e data (ex: São Paulo, 23 de janeiro de 2026)
- assinatura: Nome do declarante para assinatura`,
    userId: vitor.id,
  };

      // Template 2: Declaração de Residência QUICK - Formato Limpo (EXATAMENTE como no PDF)
      const templateQuick = {
        titulo: "Declaração de Residência - Modelo QUICK",
        conteudo: `<div style="font-family: 'Helvetica', 'Arial', sans-serif; max-width: 800px; margin: 0 auto; padding: 40px; color: #000; line-height: 1.6; font-size: 14px;">

<!-- Cabeçalho com logo à esquerda e título centralizado na mesma linha -->
<div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 40px;">
  <div style="flex-shrink: 0;">
    <img src="{{imageUrl}}" alt="QUICK" style="max-height: 50px; width: auto;" />
  </div>
  <h1 style="font-size: 20px; font-weight: bold; margin: 0; text-transform: uppercase; text-decoration: underline; flex: 1; text-align: center;">
    DECLARAÇÃO DE RESIDÊNCIA
  </h1>
</div>

<h2 style="font-size: 16px; font-weight: bold; margin: 0 0 15px 0;">
  <strong>Dados Pessoais</strong>
</h2>

<p style="margin: 5px 0;">Nome: {{nome}}</p>
<p style="margin: 5px 0;">Documento de Identidade: {{documento_identidade}}</p>
<p style="margin: 5px 0;">Órgão expedidor: {{orgao_expedidor}}</p>
<p style="margin: 5px 0;">CPF: {{cpf}}</p>
<p style="margin: 5px 0;">Nacionalidade: {{nacionalidade}}</p>
<p style="margin: 5px 0;">Telefone: {{telefone}}</p>
<p style="margin: 5px 0;">E-mail: {{email}}</p>
<p style="margin: 5px 0;">Naturalidade: {{naturalidade}}</p>
<p style="margin: 5px 0;">Endereço: {{endereco}}</p>
<p style="margin: 5px 0;">Bairro: {{bairro}}</p>
<p style="margin: 5px 0;">Cidade: {{cidade}}</p>
<p style="margin: 5px 0;">CEP: {{cep}}</p>
<p style="margin: 5px 0;">UF: {{uf}}</p>
<p style="margin: 5px 0 25px 0;">Complemento: {{complemento}}</p>

<p style="text-align: justify; margin: 25px 0; font-weight: bold;">
  Na falta de documentos para comprovação de residência, declaro para os devidos fins, sob as penas da Lei, ser residente e domiciliado no endereço acima.
</p>

<p style="text-align: justify; margin: 25px 0; font-weight: bold;">
  Declaro ainda, estar ciente de que a falsidade da presente declaração pode implicar na sanção penal prevista no Código Penal, "Art. 299 Omitir, em documento público ou particular, declaração que nele deveria constar, ou nele inserir ou fazer inserir declaração falsa ou diversa da que devia ser escrita, com o fim de prejudicar direito, criar obrigação ou alterar a verdade sobre o fato juridicamente relevante", pena de reclusão de 1 (um) a 5 (cinco) anos e multa, se o documento é público e reclusão de 1 (um) a 3 (três) anos, se o documento é particular.
</p>

<p style="margin: 40px 0;">
  {{local}}, {{dia}} de {{mes}} de {{ano}}.
</p>

<div style="margin-top: 80px; text-align: center;">
  <p style="font-weight: bold; margin: 0 0 8px 0;">{{nome}}</p>
  <div style="border-top: 1px solid #000; width: 400px; margin: 0 auto;">
  </div>
</div>

</div>`,
    imageUrl: null,
    rules: `Declaração de residência QUICK - Formato limpo e simples

IMPORTANTE: Use o modo "Colar Tudo (IA)" para preencher rapidamente.

Cole APENAS estes dados (data e local são automáticos):
Nome: 
Documento de Identidade: 
Órgão expedidor: 
CPF: 
Nacionalidade: 
Telefone: 
E-mail: 
Naturalidade: 
Endereço: 
Bairro: 
Cidade: 
CEP: 
UF: 
Complemento:

A data atual e o local (VOLTA REDONDA) serão preenchidos automaticamente.`,
    localPadrao: "VOLTA REDONDA",
    userId: vitor.id,
  };

  // Criar ou atualizar template 1
  const existingTemplate1 = await prisma.template.findFirst({
    where: { titulo: templateResidencia.titulo, userId: vitor.id },
  });

  if (!existingTemplate1) {
    await prisma.template.create({ data: templateResidencia });
    console.log(`✅ Template '${templateResidencia.titulo}' criado`);
  } else {
    await prisma.template.update({
      where: { id: existingTemplate1.id },
      data: templateResidencia,
    });
    console.log(`🔄 Template '${templateResidencia.titulo}' atualizado`);
  }

  // Criar ou atualizar template 2 (QUICK)
  const existingTemplate2 = await prisma.template.findFirst({
    where: { titulo: templateQuick.titulo, userId: vitor.id },
  });

  if (!existingTemplate2) {
    await prisma.template.create({ data: templateQuick });
    console.log(`✅ Template '${templateQuick.titulo}' criado`);
  } else {
    await prisma.template.update({
      where: { id: existingTemplate2.id },
      data: templateQuick,
    });
    console.log(`🔄 Template '${templateQuick.titulo}' atualizado`);
  }

  console.log("🎉 Templates criados com sucesso!");
}
