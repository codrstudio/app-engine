# TASKS

Arquivo padrão de tarefas do projeto.  
Este documento funciona como **pattern de acompanhamento incremental**, combinando:

- Checklist em Markdown (execução)
- Referência a PRPs (especificação)
- Visão gráfica da evolução do sistema (dependências)

Use este template em todos os projetos para garantir **consistência de execução pela IA**.

---

## Visão Geral

- Cada tarefa representa um **incremento funcional do sistema**
- Cada item **aponta para um PRP** com a especificação completa
- As fases indicam **ordem lógica de construção**, não apenas cronológica
- O diagrama final mostra **dependências reais entre incrementos**

Ao concluir uma tarefa ou um PRP garanta que:
- **O item do checklist em TASKS.md seja marcado como feito**
- **O item correspondene no grafo seja marcado com ✅**

---

## Sistema / Projeto / Milestone: <NOME>

### Fase 1 — <FASE_1_NOME>
- [x] [PRP-001: <TITULO_PRP_001>](./PRPs/PRP-001-<slug>.md)
- [x] [PRP-002: <TITULO_PRP_002>](./PRPs/PRP-002-<slug>.md)
- [x] [PRP-003: <TITULO_PRP_003>](./PRPs/PRP-003-<slug>.md)

### Fase 2 — <FASE_2_NOME>
- [x] [PRP-004: <TITULO_PRP_004>](./PRPs/PRP-004-<slug>.md)
- [ ] [PRP-005: <TITULO_PRP_005>](./PRPs/PRP-005-<slug>.md)

### Fase 3 — <FASE_3_NOME>
- [ ] [PRP-006: <TITULO_PRP_006>](./PRPs/PRP-006-<slug>.md)
- [ ] [PRP-007: <TITULO_PRP_007>](./PRPs/PRP-007-<slug>.md)

### Fase 4 — <FASE_4_NOME>
- [ ] [PRP-008: <TITULO_PRP_008>](./PRPs/PRP-008-<slug>.md)
- [ ] [PRP-009: <TITULO_PRP_009>](./PRPs/PRP-009-<slug>.md)

### Fase 5 — <FASE_5_NOME>
- [ ] [PRP-010: <TITULO_PRP_010>](./PRPs/PRP-010-<slug>.md)

### Fase 6 — <FASE_6_NOME>
- [ ] [PRP-011: <TITULO_PRP_011>](./PRPs/PRP-011-<slug>.md)

### Fase 7 — <FASE_7_NOME>
- [ ] [PRP-012: <TITULO_PRP_012>](./PRPs/PRP-012-<slug>.md)

### Fase 8 — <FASE_8_NOME>
- [ ] [PRP-013: <TITULO_PRP_013>](./PRPs/PRP-013-<slug>.md)

### Fase 9 — <FASE_9_NOME>
- [ ] [PRP-014: <TITULO_PRP_014>](./PRPs/PRP-014-<slug>.md)

## Diagrama de Dependências

```text
PRP-001 ✅
    │
    ▼
PRP-002 ✅
    │
    ▼
PRP-003 ✅
    │
    ├───────────────┐
    ▼               ▼
PRP-004 ✅       PRP-005 ⬜
    │               │
    │               ├───────────────┐
    └───────┬───────┘               ▼
            ▼                  PRP-012 ⬜ (<DESCRICAO_OPCIONAL>)
       PRP-006 ⬜
            │
            ▼
       PRP-007 ⬜
            │
            ├───────────────┐
            ▼               ▼
       PRP-008 ⬜       PRP-010 ⬜ (<DESCRICAO_OPCIONAL>)
            │
            ▼
       PRP-009 ⬜
            │
            ▼
       PRP-011 ⬜ (<DESCRICAO_OPCIONAL>)
            │
            ▼
       PRP-013 ⬜ (<DESCRICAO_OPCIONAL>)

       PRP-006 ⬜ ─────────────────► PRP-014 ⬜ (<DESCRICAO_OPCIONAL>)
       (<ETAPA_ORIGEM>)              (<ETAPA_DESTINO>)
```
