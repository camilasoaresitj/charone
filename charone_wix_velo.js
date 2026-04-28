/**
 * CHARONE IMÓVEIS — Código Wix Velo
 * Cole este código no Editor de Código da página (Developer Mode / Velo)
 * Caminho: Editor Wix → Dev Mode → Page Code
 *
 * PRÉ-REQUISITOS:
 * 1. Ative o Developer Mode no Wix (Editor → Dev Mode → Turn on Dev Mode)
 * 2. Nomeie os elementos do formulário com os IDs abaixo
 * 3. Substitua os valores de CFG antes de publicar
 */

import { fetch } from 'wix-fetch';
import wixLocation from 'wix-location';
import wixWindow from 'wix-window';

// ════════════════════════════════
// CONFIGURAÇÕES — PREENCHA AQUI
// ════════════════════════════════
const CFG = {
  whatsapp:     '5547992752270',
  kommoWebhook: 'COLE_AQUI_URL_WEBHOOK_MAKE_OU_KOMMO',
  pdfUrl:       'COLE_AQUI_URL_DO_PDF_MANUAL',
};

// Mensagem padrão do WhatsApp (botões de CTA)
const WA_MSG_PADRAO = 'Olá, Christian! Vi o site e quero saber mais sobre o investimento em studio em Itajaí.';

function waLink(msg) {
  return `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msg || WA_MSG_PADRAO)}`;
}

// ════════════════════════════════
// IDs DOS ELEMENTOS — CONFIGURE NO EDITOR WIX
// Clique no elemento → Properties & Events → ID
// ════════════════════════════════
const WA_BUTTON_IDS = [
  '#btnWaHero',      // Botão WhatsApp no Hero
  '#btnWa1',         // CTA Band 1 (após Por que Itajaí)
  '#btnWa2',         // CTA Band 2 (após Benchmark)
  '#btnWa3',         // CTA Band 3 (após Perfis)
  '#btnWaRenda',     // Botão dentro da seção Renda
  '#btnWaVideos',    // Botão dentro da seção Vídeos
  '#btnWaCasos',     // Botão dentro de Casos Reais
  '#btnWaFaq',       // Botão no FAQ
  '#btnWaFooter',    // Botão no Footer
  '#btnWaFloat',     // Botão flutuante fixo
];

// ════════════════════════════════
// INICIALIZAÇÃO DA PÁGINA
// ════════════════════════════════
$w.onReady(function () {

  // --- Configurar todos os botões WhatsApp ---
  WA_BUTTON_IDS.forEach(id => {
    try {
      $w(id).link = waLink(WA_MSG_PADRAO);
      $w(id).target = '_blank';
    } catch (e) {
      // Elemento não encontrado na página — ignore
    }
  });

  // --- Máscara de telefone no campo WhatsApp ---
  $w('#inputWa').onInput((event) => {
    let v = event.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length >= 7) {
      v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
    } else if (v.length >= 3) {
      v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    }
    $w('#inputWa').value = v;
  });

  // --- Submit do formulário ---
  $w('#btnSubmit').onClick(async () => {
    const nome  = ($w('#inputNome').value  || '').trim();
    const wa    = ($w('#inputWa').value    || '').trim();
    const email = ($w('#inputEmail').value || '').trim();
    const querManual = $w('#checkManual').checked;

    // Validação básica
    let valido = true;

    if (!nome) {
      $w('#inputNome').style.borderColor = '#dd4444';
      valido = false;
    } else {
      $w('#inputNome').style.borderColor = '#C9A055';
    }

    if (!wa) {
      $w('#inputWa').style.borderColor = '#dd4444';
      valido = false;
    } else {
      $w('#inputWa').style.borderColor = '#C9A055';
    }

    if (!email || !email.includes('@')) {
      $w('#inputEmail').style.borderColor = '#dd4444';
      valido = false;
    } else {
      $w('#inputEmail').style.borderColor = '#C9A055';
    }

    if (!valido) return;

    // Desabilitar botão
    $w('#btnSubmit').disable();
    $w('#btnSubmit').label = 'Enviando...';

    // --- Enviar lead para Kommo via webhook Make.com ---
    try {
      await fetch(CFG.kommoWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome,
          whatsapp:    wa,
          email,
          quer_manual: querManual,
          origem:      'Landing Charone Wix',
          data:        new Date().toISOString(),
        }),
      });
    } catch (err) {
      console.warn('Webhook error:', err);
      // Não bloqueia o fluxo — o lead ainda vai para o WhatsApp
    }

    // --- Disparar evento de Lead para os pixels (Meta, GA4, TikTok) ---
    // Isso funciona com os pixels configurados no Wix Marketing Integrations
    try {
      // Meta Pixel — evento Lead
      if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead', { content_name: 'Studio Investidor Itajai' });
      }
      // Google Analytics 4 — evento generate_lead
      if (typeof gtag !== 'undefined') {
        gtag('event', 'generate_lead', {
          currency: 'BRL',
          value: 0,
        });
      }
    } catch (e) { /* pixels não carregados */ }

    // --- Mostrar estado de sucesso ---
    $w('#formBox').hide();
    $w('#formSuccess').show();

    // --- Abrir PDF para download (se solicitado) ---
    if (querManual && CFG.pdfUrl && !CFG.pdfUrl.startsWith('COLE')) {
      wixLocation.to(CFG.pdfUrl);
    }

    // --- Redirecionar para WhatsApp após 1,5 segundos ---
    const msgPersonalizada = `Olá, Christian! Me chamo ${nome} e vi o site sobre o studio em Itajaí. Gostaria de saber mais sobre os perfis de investimento.`;

    setTimeout(() => {
      wixWindow.openModal(
        `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msgPersonalizada)}`
      );
    }, 1500);
  });

});

/**
 * ════════════════════════════════
 * COMO USAR ESTE ARQUIVO NO WIX
 * ════════════════════════════════
 *
 * PASSO 1 — Ativar Dev Mode
 *   Editor Wix → barra superior → Dev Mode → Turn on Dev Mode
 *
 * PASSO 2 — Abrir o código da página
 *   Lado esquerdo → ícone { } → Page Code → cole este arquivo
 *
 * PASSO 3 — Nomear os elementos do formulário
 *   Clique em cada campo → painel direito → Settings → ID
 *   Use exatamente os IDs desta lista:
 *   - Campo Nome:      inputNome
 *   - Campo WhatsApp:  inputWa
 *   - Campo Email:     inputEmail
 *   - Checkbox:        checkManual
 *   - Botão Submit:    btnSubmit
 *   - Box do form:     formBox
 *   - Box de sucesso:  formSuccess
 *   - Botões WA:       btnWaHero, btnWa1, btnWa2... (ver lista acima)
 *
 * PASSO 4 — Substituir os valores em CFG
 *   kommoWebhook: URL do webhook criado no Make.com
 *   pdfUrl:       URL pública do PDF do manual (Google Drive, Dropbox, etc.)
 *
 * PASSO 5 — Configurar pixels
 *   Editor Wix → Marketing & SEO → Marketing Integrations
 *   Adicione: Meta Pixel ID, Google Analytics G-XXXXXXXX, TikTok Pixel ID
 *
 * PASSO 6 — Publicar o site
 */
