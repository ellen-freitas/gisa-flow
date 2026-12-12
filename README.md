# GisaFlow Operations Hub

Crie uma aplicação web corporativa de alto padrão chamada "GisaFlow" (Plataforma Inteligente de Gestão de Eficiência e Gargalos Operacionais). O design deve ser focado no ambiente executivo de uma grande empresa do setor de energia: use um fundo majoritariamente branco e cinza bem claro (Light Mode), com tipografia e componentes em azul corporativo (Navy/Slate Blue) para passar seriedade, e utilize detalhes pontuais em rosa/pink exclusivo para destacar alertas críticos, botões de ação principais e KPIs de urgência.

A plataforma deve integrar visualmente os objetivos da ODS 8 (Trabalho Decente e Crescimento Econômico), transformando eficiência operacional em valor humano e produtividade.

Estruture a aplicação com as seguintes páginas e componentes:

1. LAYOUT E NAVEGAÇÃO CORPORATIVA:

- Sidebar lateral fixa com fundo azul corporativo ou branco texturizado, contendo os links: Dashboard Executivo, Linha do Tempo (Fluxo de Processos), Painel de Setores e Relatório ODS 8 (Impacto e Produtividade).

- Barra superior limpa com campo de busca global, central de notificações de gargalos e a foto de perfil do usuário.

2. TELAS PRINCIPAIS:

A. Dashboard Executivo (Foco em Alta Performance):

- Cards de Métricas Principais: "Demandas em Fluxo", "Processos Retidos (Gargalos)" com indicador rosa, "Índice de Produtividade Global (%)" e "Aderência ao SLA".

- Painel "Insights de IA - ODS 8": Um container elegante com um selo discreto da ODS 8, mostrando análises automáticas como: "A otimização do setor de Engenharia reduziu a sobrecarga de trabalho em 14% esta semana, promovendo um ambiente mais produtivo."

- Gráfico de Linhas ou Barras: Mostrando o tempo médio que cada processo leva para ser concluído.

B. Linha do Tempo de Processos (Tracking):

- Uma tabela rica e profissional que lista os projetos e solicitações da empresa.

- Ao selecionar um item, exiba um componente visual de "Gantt" ou "Stepper" (passo a passo) mostrando o caminho do processo entre as áreas, destacando em rosa exatamente onde a bola está parada e há quanto tempo.

C. Painel de Setores (Visão Gerencial):

- Divisão das demandas por departamentos da empresa de energia (Ex: Engenharia, Operações, Comercial, Suprimentos).

- Permita visualizar quais setores estão operando acima da capacidade para apoiar a redistribuição justa de trabalho (evitando sobrecarga, alinhado à ODS 8).

D. Relatório de Impacto ODS 8:

- Uma tela exclusiva com gráficos de pizza ou barras que mostram o crescimento da eficiência da empresa, redução de horas extras por estresse de processos travados e evolução do desenvolvimento profissional dos times.

3. COMPONENTES E INTERAÇÕES:

- Use componentes modernos e refinados (estilo shadcn/ui).

- Inclua um botão de destaque "Iniciar Novo Fluxo".

- Adicione filtros avançados por criticidade, setor e tempo de atraso.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://gisa-flow-pulse.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/aaa70a6b-2bac-4e19-8f8f-abed47b9f3de).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
