// Função da Vercel: recebe as respostas do quiz e grava no Neon.
// A senha do banco fica só na variável de ambiente DATABASE_URL.
import { neon } from '@neondatabase/serverless';

const clean = (value, max = 1000) =>
  String(value ?? '').replace(/[\r\n\0]+/g, ' ').trim().slice(0, max);

const reply = (status, body) => Response.json(body, { status });

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return reply(400, { ok: false, error: 'Envio inválido.' });
  }

  const nome = clean(data?.name, 100);
  const telefone = clean(data?.phone, 20);
  const cidade = clean(data?.city, 80);
  const linguagem = clean(data?.result, 100);
  const projeto = clean(data?.project, 100);
  const answers = Array.isArray(data?.answers) ? data.answers : [];
  const qa = answers.flatMap(a => [clean(a?.question), clean(a?.answer)]);

  if (data?.consent !== true || nome.length < 2 || telefone.replace(/\D/g, '').length < 10 ||
      cidade.length < 2 || !linguagem || !projeto || answers.length !== 4 || qa.some(v => !v)) {
    return reply(400, { ok: false, error: 'Dados obrigatórios ausentes.' });
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    await sql`
      INSERT INTO respostas_quiz (
        nome, telefone, cidade,
        pergunta_1, resposta_1, pergunta_2, resposta_2,
        pergunta_3, resposta_3, pergunta_4, resposta_4,
        linguagem, projeto, consentimento
      ) VALUES (
        ${nome}, ${telefone}, ${cidade},
        ${qa[0]}, ${qa[1]}, ${qa[2]}, ${qa[3]},
        ${qa[4]}, ${qa[5]}, ${qa[6]}, ${qa[7]},
        ${linguagem}, ${projeto}, ${true}
      )`;
    return reply(201, { ok: true });
  } catch (err) {
    console.error('Erro ao gravar no Neon:', err.message);
    return reply(500, { ok: false, error: 'Não foi possível salvar.' });
  }
}
