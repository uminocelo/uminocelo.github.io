---
title: Por que eu criei o Atlana
date: 2026-11-29
tags: [opensource, ai, developertools]
image: /og/atlana.png
excerpt: Dois computadores, vários agentes de IA e skills que nunca estavam iguais. Foi assim que nasceu o Atlana.
---

Há alguns meses eu trabalhava com dois computadores, um com macOS e outro com Windows, e manter as minhas skills de agentes de IA iguais nos dois estava ficando difícil. Uma skill que eu ajustava num não chegava no outro, e eu já não sabia qual era a versão certa.

A primeira solução foi simples: criei um repositório privado e passei a versionar tudo com git. Resolveu a sincronização, mas abriu outra questão. Ao testar vários agentes (Codex, Claude Code, Crush, DeepSeek, OpenCode), percebi que cada um tem suas peculiaridades: guarda as skills num lugar diferente, usa outro formato para subagents, configura servidores MCP de outro jeito e trata hooks de forma própria. Copiar arquivos de uma pasta para outra deixou de ser suficiente.

Foi daí que nasceu o Atlana: a ideia é escrever skills, rules, subagents, hooks, commands e servidores MCP uma vez só, num pacote, e instalar em cada agente no formato que ele espera.

Sei que existem outras ferramentas e harnesses que resolvem parte disso. Mas eu queria, antes de tudo, consolidar a minha própria experiência. Provavelmente eu reinventei a roda, mas foi um processo interessante.

O código está no [GitHub](https://github.com/atlana-ai-hq/atlana) e o site em https://atlana-ai-hq.github.io/.

Se você também usa mais de um agente, ou mais de uma máquina, adoraria saber como organiza isso hoje.
