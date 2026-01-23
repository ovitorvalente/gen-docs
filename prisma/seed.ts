import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

// Importa o prisma client do lib/prisma.ts para manter consistência
import { prisma } from "../lib/prisma";
import { seedTemplates } from "./seed-templates";

async function main() {
  console.log("🌱 Iniciando seed do banco de dados...");

  // Usuários padrão para desenvolvimento
  const usuarios = [
    {
      nome: "Vitor Valente",
      email: "dev.vitorlucas@gmail.com",
      senha: "Admindev16182530!",
    },
    {
      nome: "QUICKNET",
      email: "users@quick.com.br",
      senha: "quick2026",
    },
  ];

  for (const usuario of usuarios) {
    // Verifica se o usuário já existe
    const usuarioExistente = await prisma.user.findUnique({
      where: { email: usuario.email },
    });

    if (usuarioExistente) {
      console.log(`⏭️  Usuário ${usuario.email} já existe, pulando...`);
      continue;
    }

    // Hash da senha
    const senhaHash = await bcrypt.hash(usuario.senha, 12);

    // Cria o usuário
    const novoUsuario = await prisma.user.create({
      data: {
        nome: usuario.nome,
        email: usuario.email,
        senha: senhaHash,
        ativo: true,
      },
    });

    console.log(`✅ Usuário criado: ${novoUsuario.nome} (${novoUsuario.email})`);
  }

  // Cria templates padrão
  await seedTemplates(prisma);

  console.log("🎉 Seed concluído com sucesso!");
}

main()
  .catch((e) => {
    console.error("❌ Erro ao executar seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
