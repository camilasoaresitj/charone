# Guia de Construção — Landing Page Charone no Wix
> Siga seção por seção. Cada bloco indica o componente Wix a usar, o texto exato e as cores.

---

## Configurações Gerais (antes de começar)

**Paleta de cores — salve no Wix Theme:**
| Nome | Hex |
|---|---|
| Navy (fundo escuro) | #060A26 |
| Navy2 (fundo médio) | #0A1836 |
| Gold (dourado) | #C9A055 |
| Gold Light | #EED294 |
| Cream (fundo claro) | #FAF8F2 |
| Dark Gray (texto secundário) | #50525C |
| Green (destaque positivo) | #086E32 |

**Fontes:**
- Títulos: **DM Serif Display** (disponível no Wix)
- Corpo: **Inter** (disponível no Wix)

**Número WhatsApp:** 5547992752270
**URL WhatsApp padrão:** `https://wa.me/5547992752270?text=Olá%2C%20Christian!%20Vi%20o%20site%20e%20quero%20saber%20mais%20sobre%20o%20investimento%20em%20studio%20em%20Itajaí.`

---

## SEÇÃO 1 — Menu de Navegação (Header fixo)

**Componente Wix:** Header fixo

**Lado esquerdo:**
- Logo: `assets/logo.png` — altura 38px

**Lado direito:**
- Texto link: `📞 (47) 99275-2270` → link: `tel:+5547992752270`
- Botão: `Quero Investir` → cor fundo #C9A055, texto #060A26 → ancora para a seção do Formulário

---

## SEÇÃO 2 — Hero (Fundo escuro)

**Componente Wix:** Strip com fundo gradiente ou cor sólida #060A26

**Tag (texto pequeno acima):**
```
Studio Short-Stay · Itajaí / SC
```
Fonte: Inter 11px, cor #C9A055, caixa alta, espaço entre letras

**Título H1:**
```
Seu studio em Itajaí gerando
renda passiva desde o
primeiro mês de entrega
```
Fonte: DM Serif Display, ~52px, cor branca. Palavra "renda passiva" em cor #C9A055.

**Parágrafo:**
```
Gestão profissional completa — sem dor de cabeça com inquilino.
Valorização de 14% ao ano. O hóspede paga o financiamento por você.
```
Fonte: Inter 17px, cor branca 72% opacidade

**Botões lado a lado:**
1. Botão dourado: `Quero o Manual do Investidor` → ancora para Formulário
   - Fundo: #C9A055 / Texto: #060A26 / Bold
2. Botão WhatsApp verde: `Falar no WhatsApp` → link WA (ver URL no topo)
   - Fundo: #25D366 / Texto: branco / ícone WA SVG

**4 estatísticas em linha (abaixo dos botões):**
Cada stat tem borda esquerda dourada (#C9A055), número grande em DM Serif Display dourado, legenda Inter 11px branca.

| Número | Legenda |
|---|---|
| 14% a.a. | Valorização estimada |
| R$ 7.920 | Renda mensal realista |
| R$ 325 mil | A partir de |
| 10% | Entrada mínima |

---

## SEÇÃO 3 — Barra de Urgência

**Componente Wix:** Strip estreita, fundo #C9A055

**Texto centralizado:**
```
⚡ Unidades limitadas — empreendimentos em fase de lançamento em Itajaí/SC
```
Fonte: Inter 14px Bold, cor #060A26

---

## SEÇÃO 4 — Galeria de Imagens

**Componente Wix:** Galeria em faixa horizontal (Pro Gallery ou Grid Gallery)

**Imagens a usar (da pasta assets):**
1. `pulse-1.jpg` — alt: Pulse Studio Itajaí
2. `itajai-1.jpg` — alt: Itajaí
3. `pulse-2.jpg` — alt: Pulse Studio
4. `itajai-2.jpg` — alt: Itajaí
5. `pulse-3.jpg` — alt: Pulse Studio
6. `itajai-3.jpg` — alt: Itajaí
7. `pulse-4.jpg` — alt: Pulse Studio

**Configuração:** altura 260px, sem espaço entre imagens, modo "fill" (cobrir).

---

## SEÇÃO 5 — Por que Itajaí (Fundo creme)

**Componente Wix:** Strip fundo #FAF8F2

**Tag:** `Localização Estratégica` — Inter 11px, #C9A055, caixa alta

**Título H2:**
```
Por que Itajaí é o destino
certo para seu capital
```
DM Serif Display ~40px, cor #060A26

**Parágrafo intro:**
```
Cidade portuária em crescimento acelerado, destino turístico consolidado e polo universitário — três fontes de demanda que mantêm a ocupação alta o ano todo.
```

**4 cards em grid (componente: Repeater ou 4 colunas):**

Card 1 — Ícone: ⚓
- **Título:** Porto — Executivos e Negócios
- **Texto:** Maior porto exportador do Sul do Brasil. Fluxo constante de executivos e técnicos que precisam de hospedagem de médio prazo, fora da sazonalidade.

Card 2 — Ícone: 🏖️
- **Título:** Turismo — Alta Temporada Premium
- **Texto:** Balneário Camboriú a 10 km. Alta temporada dez–fev com diárias de R$500–800. Studio com cozinha compete direto com hotel 4 estrelas.

Card 3 — Ícone: 🎓
- **Título:** Univali — Demanda Contínua
- **Texto:** Uma das maiores universidades do Sul. Estudantes garantem ocupação mar–nov — modelo híbrido que maximiza o retorno anual.

Card 4 — Ícone: 📈
- **Título:** Valorização Acima da Média
- **Texto:** Itajaí registra mais de 14% a.a. nos últimos 3 anos. Infraestrutura expandindo, demanda crescente, oferta de studios ainda restrita.

**Estilo dos cards:** fundo branco, borda superior 3px dourada (#C9A055), cantos arredondados 8px, sombra sutil.

---

## CTA BAND 1 (entre Itajaí e Benchmark)

**Componente Wix:** Strip fundo #FAF8F2, borda top e bottom 1px #C9A05533

**Texto à esquerda:**
```
Quer saber se Itajaí é o mercado certo para você? Tira essa dúvida agora.
```
"Itajaí é o mercado certo para você?" em negrito dourado.

**Botão WhatsApp à direita:** `Me chama no WhatsApp →` — fundo #25D366, texto branco

---

## SEÇÃO 6 — Benchmark (Fundo escuro navy)

**Componente Wix:** Strip fundo #060A26

**Tag:** `Benchmark de Mercado` — #C9A055

**Título H2 (branco):**
```
O Mercury BC cobra R$ 1.460 a diária.
Por um quarto. Sem cozinha.
```

**Parágrafo:**
```
É aí que mora o lucro do seu studio. Mais espaço, mais privacidade, preço menor — o hóspede escolhe studio toda vez.
```
Cor: branco 60% opacidade

**2 cards lado a lado:**

Card esquerdo — Hotel (fundo #ffffff0f, borda #ffffff1a):
- **Label:** HOTEL 4 ESTRELAS (Inter 12px, caixa alta, branco 45%)
- **Preço:** R$ 1.460 (DM Serif Display 44px, branco)
- **Sub:** por noite / por quarto (branco 45%)
- **Lista com ✗ vermelho:**
  - Um quarto apenas
  - Sem cozinha
  - Sem sala de estar
  - Até 2 pessoas
  - Frigobar e mesa na parede

Card direito — Studio Charone (fundo #C9A055):
- **Label:** STUDIO CHARONE (Inter 12px, caixa alta, navy)
- **Preço:** R$ 500–800 (DM Serif Display 44px, navy)
- **Sub:** por noite / unidade completa (navy 60%)
- **Lista com ✓ navy:**
  - Quarto + sala + cozinha completa
  - Acomoda até 4 pessoas
  - Lazer no condomínio
  - Academia e rooftop com piscina
  - Localização premium

---

## CTA BAND 2 — Escuro (após Benchmark)

**Componente Wix:** Strip fundo #0A1836

**Texto (branco):**
```
Quer ver as unidades disponíveis hoje e simular o retorno no seu caso específico?
```
"ver as unidades disponíveis" em dourado.

**Botão WhatsApp:** `Quero ver as unidades` — fundo #25D366, texto branco

---

## SEÇÃO 7 — Perfis de Investimento (Fundo branco)

**Tag:** `Comparativo de Perfis` — #C9A055

**Título H2:**
```
Dois tickets. Mesma alavancagem.
```

**Parágrafo:**
```
10% de entrada, R$ 1.500/mês + R$ 9.000 semestrais durante 36 meses — mesma estrutura. Você escolhe pelo capital disponível.
```

**2 cards lado a lado (Perfis):**

Card Perfil A (header navy #060A26):
- **Header título:** PERFIL A — FAZENDA / CENTRO
- **Header preço:** R$ 600.000 (DM Serif Display 36px, cor #C9A055)
- **Header sub:** Região turística premium · Alto retorno por diária (dourado claro)
- **Tabela no corpo (fundo branco):**

| Condição | Valor |
|---|---|
| Entrada (10%) | R$ 60.000 |
| Mensais × 36 | R$ 1.500/mês |
| Semestrais × 6 | R$ 9.000 |
| Financiamento entrega | ~R$ 4.000/mês |

- **Callout verde:** ↑ Valorização estimada em 3 anos: +R$ 289.127

Card Perfil B (header dourado #C9A055):
- **Header título:** PERFIL B — PRÓXIMO À UNIVALI
- **Header preço:** R$ 325.000 (DM Serif Display 36px, cor navy)
- **Header sub:** Demanda universitária + turismo · Menor entrada (navy 60%)
- **Tabela no corpo (fundo branco):**

| Condição | Valor |
|---|---|
| Entrada (10%) | R$ 32.500 |
| Mensais × 36 | R$ 1.500/mês |
| Semestrais × 6 | R$ 9.000 |
| Financiamento entrega | ~R$ 1.750/mês |

- **Callout verde:** ↑ Valorização estimada em 3 anos: +R$ 156.502

---

## CTA BAND 3 (após Perfis)

**Componente Wix:** Strip fundo #FAF8F2

**Texto:** `Não sabe qual perfil escolher? Me chama e a gente descobre juntos em 5 minutos.`
"Me chama e a gente descobre juntos" em dourado.

**Botão WhatsApp:** `Me chama no WhatsApp` — fundo #25D366

---

## SEÇÃO 8 — Projeção de Renda (Fundo cinza claro #F5F6F8)

**Tag:** `Projeção de Renda` — #C9A055

**Título H2:**
```
O que cada perfil gera após a entrega
```

**Parágrafo:**
```
Receita líquida = faturamento bruto menos 20% de repasse à gestora. Saldo = renda líquida menos a parcela mensal do banco.
```

**2 tabelas lado a lado:**

Tabela Perfil A — header: `PERFIL A — R$ 600.000 · Short-Stay` (navy, texto branco):
| Cenário | Diária | Renda Líq. | Saldo |
|---|---|---|---|
| Conservador | R$ 320 | R$ 4.608 | +R$ 608 |
| Realista | R$ 450 | R$ 7.920 | +R$ 3.920 |
| Otimista | R$ 560 | R$ 11.648 | +R$ 7.648 |
| Alta temporada | R$ 640 | R$ 14.336 | +R$ 10.336 |

Tabela Perfil B — header: `PERFIL B — R$ 325.000 · Híbrido` (navy, texto branco):
| Período | Modalidade | Renda Mensal | Saldo |
|---|---|---|---|
| Mar–Nov | Estudante | R$ 2.200 | +R$ 450 |
| Dez–Fev | Airbnb Sazonal | R$ 5.200 | +R$ 3.450 |
| Média anual | Híbrido | R$ 2.950 | +R$ 1.200 |
| 100% Short Stay | Airbnb | R$ 4.300 | +R$ 2.550 |

**4 métricas em grid (fundo navy, texto dourado):**
| Número | Legenda |
|---|---|
| 1,32%/mês | Yield realista — Perfil A |
| +R$ 3.920 | Saldo líquido/mês — Perfil A |
| 0,91%/mês | Yield híbrido — Perfil B |
| +R$ 1.200 | Saldo médio/mês — Perfil B |

**Botão centralizado abaixo:** `Quero uma simulação personalizada` — verde WhatsApp

---

## SEÇÃO 9 — Vídeos (Fundo navy)

**Componente Wix:** Strip fundo #060A26

**Tag:** `Conheça Itajaí` — #C9A055

**Título H2 (branco):**
```
A cidade que vai trabalhar
pelo seu dinheiro
```

**Parágrafo:**
```
Veja por que Itajaí é um dos mercados imobiliários mais aquecidos do Sul do Brasil.
```
Branco 60%.

**3 vídeos em grid (componente: Video Player ou Wix Video):**

> ⚠️ Suba os vídeos no Wix Media Manager antes:
> - `video-itajai-1.mp4` → label: Itajaí — Centro e Orla
> - `video-itajai-2.mp4` → label: Itajaí — Infraestrutura e Crescimento
> - `video-itajai-3.mp4` → label: Itajaí — Destino Turístico
> - `video-studio.mp4` → label: Interior do Studio — Pulse (se < 500MB)

**Configuração de cada vídeo:** autoplay, muted, loop, sem controles visíveis, label no rodapé.

**Botão abaixo (dourado):** `Quero visitar um empreendimento` → link WhatsApp

---

## SEÇÃO 10 — Como Funciona (Fundo branco)

**Tag:** `Como Funciona` — #C9A055

**Título H2:**
```
Do contrato ao primeiro depósito
em 5 etapas
```

**Parágrafo:** `Cada etapa é estruturada — você sabe o que vem a seguir, sem surpresas.`

**5 steps verticais (Repeater ou cards individuais):**

| Nº | Título | Badge (prazo) | Descrição |
|---|---|---|---|
| 01 | Consultoria Inicial | 7 a 14 dias | Diagnóstico do seu perfil de investidor. Definição de capital, objetivos e horizonte. Apresentação dos empreendimentos e visita técnica. |
| 02 | Escolha e Reserva | 3 a 5 dias | Seleção da unidade (vista, andar, metragem). Reserva com sinal simbólico. Análise jurídica da incorporação registrada em cartório. |
| 03 | Contrato e Entrada | 15 a 30 dias | Assinatura do Contrato de Compra e Venda. Pagamento de 10% de entrada. Início das parcelas mensais durante a obra. |
| 04 | Obra e Acompanhamento | 36 meses | Relatórios fotográficos mensais. Reajuste pelo INCC. Suporte para cessões de direitos durante a obra. |
| 05 | Entrega e Operação | Mês 37+ | Vistoria, chaves, financiamento bancário (70%). Contrato com a gestora. Primeiro repasse no mês seguinte à entrega. |

**Estilo:** número em caixa dourada 50×50px, badge navy arredondado com texto dourado, fundo do step cinza claro #F5F6F8.

---

## SEÇÃO 11 — Casos Reais (Fundo creme #FAF8F2)

**Tag:** `Experiências Reais` — #C9A055

**Título H2:** `Investidores reais. Números reais.`

**Parágrafo:** `Três perfis que migraram capital para studios short-stay em Itajaí.`

**3 cards (Repeater):**

Card 1 — Header navy com borda esquerda dourada:
- **Nome:** Carlos — Empresário, 52 anos
- **Sub:** Migrou de CDB para 2 studios em Itajaí
- **Antes:** R$ 800k em CDB — ~9,6% a.a. líquido
- **Resultado:** +R$ 578k em 3 anos · R$ 12.500/mês (verde)
- **Diferencial:** Cessão de direitos a qualquer momento

Card 2:
- **Nome:** Fernanda — Médica, 38 anos
- **Sub:** Primeiro investimento imobiliário
- **Antes:** Salário alto, sem investimentos ativos
- **Resultado:** R$ 32.500 entrada · R$ 2.950/mês passivo (verde)
- **Diferencial:** Zero gestão — gestora cuida de tudo

Card 3:
- **Nome:** Ricardo — Engenheiro, 45 anos
- **Sub:** Diversificou a carteira imobiliária
- **Antes:** Imóveis residenciais com inadimplência
- **Resultado:** Sem inquilino problemático · sem contrato fixo (verde)
- **Diferencial:** Liquidez parcial via cessão durante a obra

**Botão centralizado:** `Quero conversar sobre meu caso` — verde WhatsApp

---

## SEÇÃO 12 — FAQ (Fundo branco)

**Tag:** `Dúvidas Frequentes` — #C9A055

**Título H2:**
```
O que todo investidor pergunta
antes de assinar
```

**Parágrafo:** `Respostas diretas, sem enrolação.`

**Componente Wix:** Accordion (FAQ) — 7 itens:

1. **P:** E se a obra atrasar?
   **R:** Há cláusula de tolerância de 180 dias. Após esse prazo: multa diária ou rescisão com devolução corrigida. Incorporadoras com histórico em Itajaí entregam no prazo.

2. **P:** Posso vender antes da entrega?
   **R:** Sim — cessão de direitos. Empreendimentos em valorização saem com 20–40% de ágio sobre o valor pago, sem esperar as chaves.

3. **P:** E se eu precisar do dinheiro antes?
   **R:** Três caminhos: (a) cessão para outro investidor, (b) distrato contratual com retenção, (c) refinanciamento na entrega para liberar capital sem vender.

4. **P:** Posso usar o studio nas férias?
   **R:** Sim — você bloqueia datas no sistema da gestora. Recomendamos temporadas baixas para não perder receita das altas.

5. **P:** É seguro juridicamente?
   **R:** Incorporações registradas em cartório, contratos sob a Lei 4.591/64 e Lei 10.931/04 (patrimônio de afetação). O investimento imobiliário mais regulado do Brasil.

6. **P:** Posso financiar na entrega?
   **R:** Sim — bancos financiam até 70% do imóvel pronto em até 35 anos. Studios com matrícula individualizada são aceitos como garantia.

7. **P:** E se a ocupação cair?
   **R:** No cenário conservador (60% ocupação, R$ 320/diária), a renda líquida é R$ 4.608 — cobrindo a parcela do banco de R$ 4.000 com +R$ 608 de sobra.

**Texto abaixo do FAQ:** `Ainda tem dúvidas? A gente responde agora.`
**Botão WhatsApp:** `Tirar dúvida agora`

---

## SEÇÃO 13 — Formulário de Lead (Fundo navy)

**Componente Wix:** Strip fundo #060A26

**Tag:** `Fale com um Especialista` — #C9A055

**Título H2 (branco):**
```
Receba o Manual do
Investidor — gratuito
```

**Parágrafo:** `Preencha abaixo. Nossa equipe entra em contato em até 2 horas úteis.`

**Layout 2 colunas:**

Coluna esquerda — 4 benefícios:
| Ícone | Título | Subtítulo |
|---|---|---|
| 📊 | Manual completo do investidor | 21 páginas com simulações, perfis, casos reais e estrutura do investimento. |
| 🏠 | Consultoria inicial gratuita | Reunião de diagnóstico sem compromisso — entendemos seu perfil e objetivos. |
| ⚡ | Resposta em até 2 horas | Atendimento de seg a sáb, das 8h às 20h. |
| 🔒 | Seus dados estão seguros | Não compartilhamos suas informações com terceiros. |

Coluna direita — Formulário (caixa branca, cantos arredondados):
- **Título:** Quero saber mais
- **Sub:** Preencha e entramos em contato via WhatsApp.
- **Campo 1:** Nome completo * (ID Wix: `#inputNome`)
- **Campo 2:** WhatsApp * — placeholder: (47) 99999-9999 (ID: `#inputWa`)
- **Campo 3:** E-mail * (ID: `#inputEmail`)
- **Checkbox:** ☑ Quero receber o **Manual do Investidor** em PDF (gratuito) (ID: `#checkManual`)
- **Botão submit:** `Entrar em Contato pelo WhatsApp →` — fundo #C9A055, texto navy bold (ID: `#btnSubmit`)
- **Nota:** 🔒 Seus dados não serão compartilhados

**Estado de sucesso (oculto inicialmente, ID: `#formSuccess`):**
- Ícone ✓ verde
- Título: Dados recebidos!
- Texto: Redirecionando para o WhatsApp em instantes...

> ⚠️ O código Velo que conecta esse formulário ao Kommo está no arquivo `charone_wix_velo.js`

---

## SEÇÃO 14 — Footer (Fundo #0A1836)

**Componente Wix:** Footer

- Logo: `assets/logo.png` — altura 44px, centralizado
- Texto: `CRECI 50709 — Christian Charone` (branco 30%)
- Links em linha:
  - `(47) 99275-2270` → `tel:+5547992752270`
  - `contato@charoneebragaimoveis.com.br` → `mailto:contato@charoneebragaimoveis.com.br`
  - `@christiancharone` → `https://instagram.com/christiancharone`
- Botão WhatsApp: `Falar com Christian agora` — fundo #25D366, pill (border-radius 24px)
- Copyright: `© 2025 Charone Imóveis · Todos os direitos reservados · Números baseados em projeções de mercado — valores meramente ilustrativos` (branco 22%)

---

## Botão Flutuante WhatsApp

**Componente Wix:** Botão flutuante fixo (canto inferior direito)
- Ícone WhatsApp SVG ou imagem
- Fundo #25D366, circular 58×58px
- Link: URL WhatsApp padrão (ver topo do documento)
- **ID Wix:** `#btnWaFloat`

---

## Configuração dos Pixels (Wix Marketing Integrations)

**Caminho no Wix:** Painel → Marketing & SEO → Marketing Integrations

1. **Meta Pixel** → cole o ID do pixel do Meta Business Suite
2. **Google Analytics 4** → cole o Measurement ID (G-XXXXXXXX)
3. **Google Ads** → cole o Conversion ID se tiver campanha ativa
4. **TikTok Pixel** → cole o Pixel ID se tiver conta TikTok Ads

> Esses pixels vão rastrear automaticamente pageviews. Para rastrear o submit do formulário como "Lead", ative o Velo e adicione o evento no código (já incluído no arquivo `charone_wix_velo.js`).
