# Registry Pattern

Auto-discovery de componentes via convenção de nome + registro por side-effect.

## Mecanismo

```
1. Dev cria arquivo com sufixo convencional:   algo.action.ts
2. Arquivo chama registry.register(def) como side-effect do import
3. No startup, loader faz glob("**/*.action.js") e dynamic import de cada match
4. Registry armazena em Map<name, definition>
5. Consumers acessam via registry.get(name) ou registry.execute(name, input)
```

Nenhum index file. Nenhum import manual. Adicionar = criar arquivo. Remover = deletar arquivo.

## Contrato minimo

```ts
interface ComponentDefinition {
  name: string;           // Identificador unico: "modulo.operacao"
  module: string;         // Agrupamento logico
  path: string;           // import.meta.url (debug/rastreio)
  type: string;           // Discriminador literal do componente
  description: string;
}
```

Cada registry estende este contrato com campos especificos (schemas, schedule, handler, etc).

## Quando usar

Use quando a camada atende TODOS estes criterios:

1. **Cresce por adição** — novas unidades aparecem com frequencia
2. **Estrutura uniforme** — cada unidade tem o mesmo shape (schema, handler, metadata)
3. **Independencia** — cada unidade funciona sozinha, sem depender das outras
4. **Registro repetitivo** — sem auto-discovery, cada nova unidade exige editar um arquivo central

## Quando NÃO usar

- **Unidades seletivas** — nem todo arquivo da pasta precisa ser carregado (ex: utilitários)
- **Acoplamento 1:1** — componente existe apenas como dependencia de outro (ex: prompt pertence a um agent)
- **Poucas unidades estáveis** — se a pasta tem 3 arquivos e raramente muda, import explicito é mais claro
- **Decisão arquitetural** — cada novo item requer avaliação, não é mecânico (ex: agents LangGraph)

## Anatomia

```
componentes/
├── _registry.ts          # Registry especializado (extends BaseRegistry)
├── modulo-a/
│   ├── foo.tipo.ts       # Chama registry.register() no final
│   └── bar.tipo.ts
└── modulo-b/
    └── baz.tipo.ts
```

```
registry/
├── base.ts               # BaseRegistry<T> — get, getAll, getByModule, search
└── loader.ts             # loadComponents(pattern, basePath) — glob + dynamic import
```

## BaseRegistry

Funcionalidades comuns a todos os registries:

- `register(component)` — valida e armazena. Rejeita duplicatas.
- `get(name)` / `has(name)` — lookup por nome
- `getAll()` — todos os componentes
- `getByModule(module)` — filtro por modulo
- `search(query)` — busca em name/description
- `validate(component)` — hook para subclasses adicionarem regras

## Loader

```ts
async function loadComponents(pattern: string, basePath: string) {
  const files = await glob(pattern, { cwd: basePath, absolute: true });
  for (const file of files) {
    await import(pathToFileURL(file).href);  // side-effect: register()
  }
}
```

O loader não sabe nada sobre o tipo de componente. Apenas importa. O registro acontece dentro de cada arquivo.
