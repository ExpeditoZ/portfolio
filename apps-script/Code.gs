/**
 * Formulário de contato do portfólio — Google Apps Script.
 *
 * O que faz: recebe a mensagem do site, grava uma linha na planilha
 * e manda um aviso para o seu e-mail.
 *
 * Como usar (passo a passo completo no README.md do projeto):
 * 1. Crie uma Planilha Google. Na primeira aba, linha 1, escreva:
 *    Data | Nome | E-mail | Assunto | Mensagem | Idioma
 * 2. Na planilha: Extensões > Apps Script. Apague o conteúdo e cole este arquivo.
 * 3. Troque NOTIFY_EMAIL se quiser receber os avisos em outro endereço.
 * 4. Implantar > Nova implantação > tipo "App da Web"
 *    - Executar como: Eu
 *    - Quem pode acessar: Qualquer pessoa
 * 5. Autorize, copie a URL que termina em /exec e cole em js/config.js (CONTACT_ENDPOINT).
 *
 * Sempre que alterar este código, faça Implantar > Gerenciar implantações >
 * editar > Nova versão, para a URL continuar a mesma.
 */

var NOTIFY_EMAIL = "expedito.farias.melo2003@gmail.com";
var MAX_MESSAGE = 2000;
var MAX_PER_HOUR = 20; // limite geral de mensagens por hora (proteção contra spam)

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    // Campo invisível: se veio preenchido, é robô. Finge sucesso e descarta.
    if (data.website) return json_({ ok: true });

    var name = clean_(data.name, 120);
    var email = clean_(data.email, 160);
    var subject = clean_(data.subject, 160);
    var message = clean_(data.message, MAX_MESSAGE);
    var lang = clean_(data.lang, 5);

    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return json_({ ok: false, error: "invalid" });
    }

    // Limite por hora usando o cache do Apps Script
    var cache = CacheService.getScriptCache();
    var count = Number(cache.get("count") || 0);
    if (count >= MAX_PER_HOUR) return json_({ ok: false, error: "rate_limited" });
    cache.put("count", String(count + 1), 3600);

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    // O apóstrofo impede que um texto começando com "=" vire fórmula
    sheet.appendRow([new Date(), safe_(name), safe_(email), safe_(subject), safe_(message), lang]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: "[Portfólio] " + (subject || "Nova mensagem de " + name),
      body: "Nome: " + name + "\nE-mail: " + email + "\nIdioma: " + lang + "\n\n" + message
    });

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: "server" });
  }
}

function doGet() {
  return json_({ ok: true, info: "Endpoint do formulário de contato. Use POST." });
}

function clean_(value, max) {
  return String(value || "").replace(/\s+$/g, "").replace(/^\s+/g, "").slice(0, max);
}

function safe_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
