import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Variáveis de ambiente NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY devem estar definidas"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

const BUCKET_NAME = "documentos-imagens";

/**
 * Faz upload de uma imagem para o Supabase Storage
 * @param file Arquivo a ser enviado
 * @returns URL pública da imagem
 */
export async function uploadImagem(file: File): Promise<string> {
  try {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      console.error("Erro ao fazer upload:", error);
      
      // Se o bucket não existir, retornar erro amigável
      if (error.message.includes("Bucket not found")) {
        throw new Error(
          `Bucket "${BUCKET_NAME}" não encontrado. Por favor, crie o bucket no Supabase Storage ou desabilite o upload de imagens.`
        );
      }
      
      throw new Error(`Erro ao fazer upload da imagem: ${error.message}`);
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from(BUCKET_NAME).getPublicUrl(data.path);

    return publicUrl;
  } catch (error: any) {
    console.error("Erro ao processar upload:", error);
    throw error;
  }
}

/**
 * Deleta uma imagem do Supabase Storage
 * @param url URL da imagem a ser deletada
 */
export async function deletarImagem(url: string): Promise<void> {
  try {
    // Extrair o caminho do arquivo da URL
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split(`/${BUCKET_NAME}/`);
    
    if (pathParts.length < 2) {
      throw new Error("URL inválida");
    }

    const filePath = pathParts[1];

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([filePath]);

    if (error) {
      console.error("Erro ao deletar imagem:", error);
      throw new Error(`Erro ao deletar imagem: ${error.message}`);
    }
  } catch (error) {
    console.error("Erro ao processar deleção:", error);
    throw error;
  }
}

/**
 * Lista todas as imagens do bucket
 */
export async function listarImagens() {
  const { data, error } = await supabase.storage.from(BUCKET_NAME).list();

  if (error) {
    console.error("Erro ao listar imagens:", error);
    throw new Error(`Erro ao listar imagens: ${error.message}`);
  }

  return data;
}
