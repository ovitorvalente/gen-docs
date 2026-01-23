import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

config({ path: ".env.local" });

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL não está definida");
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function verificarTemplates() {
  try {
    console.log("🔍 Verificando templates no banco de dados...\n");

    const templates = await prisma.template.findMany({
      include: {
        user: {
          select: {
            nome: true,
            email: true,
          },
        },
      },
      orderBy: {
        criadoEm: "desc",
      },
    });

    if (templates.length === 0) {
      console.log("❌ Nenhum template encontrado no banco de dados.");
      console.log("\n💡 Execute o seed para criar templates padrão:");
      console.log("   npx tsx prisma/seed.ts");
      return;
    }

    console.log(`✅ Encontrados ${templates.length} template(s):\n`);

    templates.forEach((template, index) => {
      console.log(`${index + 1}. ${template.titulo}`);
      console.log(`   ID: ${template.id}`);
      console.log(`   Criado por: ${template.user.nome} (${template.user.email})`);
      console.log(`   Data: ${template.criadoEm.toLocaleString("pt-BR")}`);
      console.log(`   Local Padrão: ${template.localPadrao || "Não definido"}`);
      console.log(`   Imagem: ${template.imageUrl ? "Sim" : "Não"}`);
      console.log(`   Conteúdo: ${template.conteudo.length} caracteres`);
      console.log("");
    });
  } catch (error) {
    console.error("❌ Erro ao verificar templates:", error);
    if (error instanceof Error && error.message.includes("ECONNREFUSED")) {
      console.error("\n💡 Verifique se:");
      console.error("   1. O banco de dados está rodando");
      console.error("   2. A variável DATABASE_URL está configurada corretamente");
      console.error("   3. As credenciais estão corretas");
    }
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

verificarTemplates();
