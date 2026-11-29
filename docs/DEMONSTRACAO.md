# Demonstração do fluxo principal com dados fictícios

Como preparar uma demonstração do Elo Alimentar sem dados pessoais reais e conferir o fluxo principal: **do produto perto de vencer até a retirada pela entidade** (RF-01 → RF-03 → RF-04 → RF-05).

> Os testes automatizados (`npm test`) **não precisam** de nada disto: rodam sem rede, com o banco simulado. Este guia é para ver o fluxo funcionando nas telas.

## 1. Pré-requisitos

- Supabase com as migrações aplicadas e o app rodando (`npm run dev`) ou publicado no Vercel — ver [`COLOCAR-NO-AR.md`](COLOCAR-NO-AR.md).
- Dois celulares ou duas janelas do navegador (uma anônima), para entrar com as duas contas ao mesmo tempo.

## 2. Contas de demonstração (fictícias)

Crie dois usuários em **Supabase > Authentication > Users > Add user** (com *Auto Confirm User*). Use e-mails de teste da equipe e senhas que **não** vão para o repositório. Depois rode, no SQL Editor, o bloco certo de [`supabase/cadastro-contas.sql`](../supabase/cadastro-contas.sql) com estes valores fictícios:

| Perfil | Campo | Valor fictício |
|---|---|---|
| Comerciante | nome | Mercadinho Exemplo |
| | bairro | Centro |
| | endereço | Rua Exemplo, 100 — porta lateral |
| | latitude, longitude | -5.0892, -42.8019 (Centro de Teresina, aproximado) |
| | WhatsApp comercial | **número de um integrante da equipe**, digitado só no SQL Editor ou na tela "Meu estabelecimento" |
| Entidade | nome | Banco de Alimentos Esperança |
| | bairro | Centro |

> **Por que o WhatsApp de um integrante:** o botão "Conversar no WhatsApp" abre uma conversa de verdade. Um número inventado pode pertencer a alguém. Nunca escreva o número em arquivos do repositório.

## 3. Produtos de demonstração

Entre como **Mercadinho Exemplo** e cadastre em **Início > + Cadastrar produto** (datas relativas ao dia da demonstração):

| Produto | Unidade | Quantidade | Preço | Validade |
|---|---|---|---|---|
| Iogurte natural | un | 6 | R$ 3,50 | amanhã |
| Pão de forma | un | 3 | R$ 7,90 | daqui a 3 dias |
| Banana prata | kg | 2,5 | R$ 4,99 | daqui a 10 dias |

Produtos com validade passada não podem ser cadastrados (RF-01, regra 1). É o cenário de falha que vale mostrar.

## 4. Roteiro do fluxo principal (cerca de 3 minutos)

| Passo | Conta | Ação | Resultado esperado |
|---|---|---|---|
| 1 | Comerciante | Abrir **Início** | Contador "Vencem em até 3 dias" = **2** (iogurte e pão de forma; a banana não entra) |
| 2 | Comerciante | Abrir **Validade** | Iogurte ("vence amanhã") em cima e pão de forma ("vence em 3 dias") embaixo, cada um com **Promoção** e **Doar** |
| 3 | Comerciante | **Doar** no iogurte, quantidade 6, prazo sugerido, **Publicar doação** | Vai para "Minhas doações" com "Doação publicada" e status **ativo**; o estoque do iogurte vai a 0 |
| 4 | Entidade | Abrir o **Mural** (no celular, autorizando a localização; ou **Por bairro** > Centro) | Card "Iogurte natural · 6 un", Mercadinho Exemplo, "Buscar em: Rua Exemplo, 100", prazo e, no modo GPS, a distância em km |
| 5 | Entidade | **Conversar no WhatsApp** | Abre o WhatsApp com a mensagem pronta: "Olá! Somos da entidade Banco de Alimentos Esperança e vimos no Elo Alimentar a doação de 6 un de Iogurte natural…" |
| 6 | Comerciante | Atualizar **Minhas doações** | "1 entidade chamou no WhatsApp" |
| 7 | Comerciante | **Marcar como retirado** e confirmar | Doação vai para o Histórico como **retirado**; o contador de retiradas sobe para 1 |

**Cenário de falha para mostrar (RF-04):** ao publicar, escolher um prazo de retirada depois do fim da validade. A publicação é bloqueada com "O prazo de retirada não pode passar da validade do produto (dd/mm/aaaa)."

## 5. Depois da demonstração

- Cancele ou marque como retiradas as doações ativas de teste, para não ficarem no mural.
- Não use as contas de demonstração com estabelecimentos reais: para o piloto, a equipe cria contas próprias (ver `COLOCAR-NO-AR.md`, passo 2).
