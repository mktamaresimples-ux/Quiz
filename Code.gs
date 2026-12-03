/**
 * Amar é Simples — recebimento das respostas do quiz.
 * Este script deve ser colado no Apps Script vinculado à planilha informada.
 */
const SPREADSHEET_ID = '1ekdgo7EIKsNmqRRJ6-fpUlSKzlYPioTg-UL5nW7xIvI';
const TAB_NAME = 'Respostas do Quiz';
const HEADERS = ['Data e hora','Nome completo','Telefone / WhatsApp','Cidade','Pergunta 1','Resposta 1','Pergunta 2','Resposta 2','Pergunta 3','Resposta 3','Pergunta 4','Resposta 4','Linguagem do amor','Projeto','Consentimento'];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    if (!data.consent || !data.name || !data.phone || !data.city || !data.answers || data.answers.length !== 4) {
      throw new Error('Dados obrigatórios ausentes.');
    }
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(TAB_NAME);
    if (!sheet) sheet = ss.insertSheet(TAB_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1,1,1,HEADERS.length).setFontWeight('bold').setBackground('#4469A6').setFontColor('#FFFFFF');
    }
    const answers = data.answers;
    const row = [new Date(), clean(data.name), clean(data.phone), clean(data.city),
      clean(answers[0].question), clean(answers[0].answer),
      clean(answers[1].question), clean(answers[1].answer),
      clean(answers[2].question), clean(answers[2].answer),
      clean(answers[3].question), clean(answers[3].answer),
      clean(data.result), clean(data.project), 'Sim'];
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}
function clean(value) {
  return String(value == null ? '' : value).replace(/[\r\n]+/g,' ').trim().slice(0,1000);
}
