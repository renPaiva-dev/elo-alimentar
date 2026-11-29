Implemente a métrica do pitch descrita na ESPECIFICACAO-MVP.md (RF-04, regra 6: número de doações com status "retirado" nos primeiros 30 dias de uso; meta 5).

Crie o arquivo shared/utils/metrica.js exportando a função metricaDoPitch(doacoes, inicioDeUso). O contrato está nos testes de shared/test/metrica.test.js, que hoje falham porque o arquivo não existe.

Regras:
1. Não altere nenhum arquivo de teste.
2. Não crie dependências nem altere package.json.
3. Altere apenas shared/utils/metrica.js.
4. Verifique rodando: npx vitest run
5. Ao final, diga o que mudou e o resultado dos testes.
