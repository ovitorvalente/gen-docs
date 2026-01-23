"use client";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

/**
 * Gera um PDF a partir de um elemento HTML
 */
export async function gerarPDF(
  elementoId: string,
  nomeArquivo: string = "documento.pdf"
) {
  const elemento = document.getElementById(elementoId);
  if (!elemento) {
    throw new Error("Elemento não encontrado");
  }

  // Função para converter cores modernas (lab, lch) para RGB
  const converterCoresParaRGB = (doc: Document) => {
    // Injetar CSS global para forçar todas as cores para RGB
    const styleSheet = doc.createElement("style");
    styleSheet.id = "pdf-color-fix";
    styleSheet.textContent = `
      * {
        color: rgb(0, 0, 0) !important;
        background-color: transparent !important;
        border-color: rgb(229, 231, 235) !important;
      }
      body, html {
        background-color: rgb(255, 255, 255) !important;
        color: rgb(0, 0, 0) !important;
      }
      [class*="bg-"] {
        background-color: rgb(255, 255, 255) !important;
      }
      [class*="text-"] {
        color: rgb(0, 0, 0) !important;
      }
    `;
    
    // Remover stylesheet anterior se existir
    const existing = doc.getElementById("pdf-color-fix");
    if (existing) {
      existing.remove();
    }
    
    doc.head.appendChild(styleSheet);

    // Converter estilos inline que podem ter cores problemáticas
    const allElements = doc.querySelectorAll("*");
    allElements.forEach((el) => {
      const htmlEl = el as HTMLElement;
      
      // Lista de propriedades que podem conter cores
      const colorProps = [
        "color",
        "background-color",
        "background",
        "border-color",
        "border-top-color",
        "border-right-color",
        "border-bottom-color",
        "border-left-color",
        "outline-color",
      ];

      colorProps.forEach((prop) => {
        try {
          const value = htmlEl.style.getPropertyValue(prop);
          if (value && (
            value.includes("lab(") || 
            value.includes("lch(") || 
            value.includes("oklab(") || 
            value.includes("oklch(") ||
            value.includes("color-mix(")
          )) {
            // Remover propriedade problemática
            htmlEl.style.removeProperty(prop);
          }
        } catch (e) {
          // Ignorar erros
        }
      });
    });
  };

  // Capturar o elemento como imagem
  // Configuração otimizada para evitar erros de cores não suportadas
  const canvas = await html2canvas(elemento, {
    scale: 1.5,
    useCORS: true,
    logging: false,
    backgroundColor: "#ffffff",
    removeContainer: false,
    allowTaint: false,
    foreignObjectRendering: false,
    // Converter cores problemáticas antes de renderizar
    onclone: (clonedDoc, element) => {
      converterCoresParaRGB(clonedDoc);
    },
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
  const imgX = (pdfWidth - imgWidth * ratio) / 2;
  const imgY = 10;

  pdf.addImage(
    imgData,
    "PNG",
    imgX,
    imgY,
    imgWidth * ratio,
    imgHeight * ratio
  );

  pdf.save(nomeArquivo);
}

/**
 * Gera PDF de múltiplas páginas
 */
export async function gerarPDFMultiPagina(
  elementoId: string,
  nomeArquivo: string = "documento.pdf"
) {
  const elemento = document.getElementById(elementoId);
  if (!elemento) {
    throw new Error("Elemento não encontrado");
  }

  const canvas = await html2canvas(elemento, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: "#ffffff",
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;

  let heightLeft = imgHeight;
  let position = 0;

  const ratio = pdfWidth / imgWidth;
  const scaledHeight = imgHeight * ratio;

  pdf.addImage(imgData, "PNG", 0, position, pdfWidth, scaledHeight);
  heightLeft -= pdfHeight;

  while (heightLeft >= 0) {
    position = heightLeft - scaledHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, pdfWidth, scaledHeight);
    heightLeft -= pdfHeight;
  }

  pdf.save(nomeArquivo);
}
