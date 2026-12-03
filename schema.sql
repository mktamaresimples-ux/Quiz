-- Rode uma vez no SQL Editor do Neon.
CREATE TABLE IF NOT EXISTS respostas_quiz (
  id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  criado_em     TIMESTAMPTZ NOT NULL DEFAULT now(),
  nome          TEXT NOT NULL,
  telefone      TEXT NOT NULL,
  cidade        TEXT NOT NULL,
  pergunta_1    TEXT NOT NULL,
  resposta_1    TEXT NOT NULL,
  pergunta_2    TEXT NOT NULL,
  resposta_2    TEXT NOT NULL,
  pergunta_3    TEXT NOT NULL,
  resposta_3    TEXT NOT NULL,
  pergunta_4    TEXT NOT NULL,
  resposta_4    TEXT NOT NULL,
  linguagem     TEXT NOT NULL,
  projeto       TEXT NOT NULL,
  consentimento BOOLEAN NOT NULL CHECK (consentimento)
);
