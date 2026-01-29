# Agiliza Design System

> Guia de referencia para construir interfaces consistentes.

---

## ⚠️ REFERENCIAS OBRIGATORIAS

**Consulte SEMPRE antes de implementar:**

| Recurso | Caminho | Conteudo |
|---------|---------|----------|
| **shadcn/ui** | `refs/ux/shadcn-v4/` | Componentes base, exemplos |
| **Framer Motion** | `refs/ux/framer-motion.md` | Animacoes, transicoes |
| **Mobile Patterns** | `refs/ux/mobile-patterns.md` | Gestos, touch, PWA |

---

## Regras Criticas

**PROIBIDO:**
- Emojis (usar Lucide icons)
- Cores hardcoded (usar tokens semanticos)
- Criar componentes sem verificar existentes

**OBRIGATORIO:**
- Mobile-first (< 768px)
- Touch targets 44x44px
- Todos estados: loading, error, empty

---

## Layout de Pagina Settings

```tsx
<div className="flex flex-col h-full">
  {/* Header */}
  <div className="flex items-center justify-between pb-4 border-b">
    <div className="flex items-center gap-3">
      <Button asChild variant="ghost" size="icon" className="h-8 w-8">
        <Link href="/settings"><ArrowLeft className="h-4 w-4" /></Link>
      </Button>
      <div>
        <h1 className="text-lg font-semibold">Titulo</h1>
        <p className="text-sm text-muted-foreground">Descricao</p>
      </div>
    </div>
    <Button variant="ghost" size="icon" onClick={refresh}>
      <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
    </Button>
  </div>

  {/* Conteudo */}
  <div className="flex-1 overflow-auto py-4">
    {loading ? <LoadingState /> : error ? <ErrorState /> : <Content />}
  </div>

  {/* Footer (opcional) */}
  <div className="pt-4 border-t">
    <Button className="w-full" variant="outline">Acao</Button>
  </div>
</div>
```

---

## Card de Entidade

```tsx
<Card className={!isActive ? "opacity-60" : ""}>
  <CardContent className="p-4">
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium truncate">{title}</h3>
          <Badge variant={isActive ? "default" : "secondary"}>Status</Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{desc}</p>
        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Icon className="h-3 w-3" />{meta}</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 mt-3 pt-3 border-t">
      <Button variant="outline" size="sm" className="flex-1">Acao</Button>
    </div>
  </CardContent>
</Card>
```

---

## Item de Lista

```tsx
<Link href={href}>
  <div className="flex items-start gap-3 p-4 hover:bg-muted/50 transition-colors border-b min-h-[72px]">
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted shrink-0">
      <Icon className="h-5 w-5 text-muted-foreground" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="font-medium truncate">{title}</p>
      <p className="text-sm text-muted-foreground truncate">{subtitle}</p>
    </div>
    <ChevronRight className="h-5 w-5 text-muted-foreground" />
  </div>
</Link>
```

---

## Estados

### Loading
```tsx
<div className="flex flex-col items-center justify-center py-16 gap-3">
  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
  <p className="text-sm text-muted-foreground">Carregando...</p>
</div>
```

### Error
```tsx
<div className="flex flex-col items-center justify-center py-16 gap-3">
  <p className="text-sm text-destructive">{error}</p>
  <Button variant="outline" onClick={retry}>Tentar novamente</Button>
</div>
```

### Empty
```tsx
<div className="flex flex-col items-center justify-center py-16 gap-4">
  <Icon className="h-16 w-16 text-muted-foreground" />
  <div className="text-center">
    <h2 className="text-lg font-semibold">Nenhum item</h2>
    <p className="text-sm text-muted-foreground mt-1">Descricao.</p>
  </div>
  <Button>Criar</Button>
</div>
```

---

## Tokens

### Cores (usar CSS variables)
```
bg-background, bg-card, bg-muted, bg-muted/50
text-foreground, text-muted-foreground, text-primary, text-destructive
```

### Espacamentos
```
gap-2 (8px)   - botoes inline
gap-3 (12px)  - icone + texto
gap-4 (16px)  - padrao
py-4          - padding vertical
px-4          - padding horizontal
```

### Tipografia
```
text-lg font-semibold  - titulo pagina
font-medium            - titulo item
text-sm text-muted-foreground - descricao
text-xs text-muted-foreground - metadata
```

### Icones (Lucide)
```
h-5 w-5  - menu items, nav
h-4 w-4  - botoes
h-3 w-3  - metadata inline
h-8 w-8  - status cards
h-16 w-16 - empty states
```

---

## Botoes

```tsx
// Acao primaria
<Button>Salvar</Button>

// Secundaria
<Button variant="outline">Cancelar</Button>

// Icon button (header)
<Button variant="ghost" size="icon" className="h-8 w-8">
  <Icon className="h-4 w-4" />
</Button>

// Destrutiva
<Button variant="outline" className="text-destructive hover:bg-destructive/10">
  Excluir
</Button>

// Full width
<Button className="w-full" variant="outline">Acao</Button>

// Com icone
<Button><Plus className="mr-2 h-4 w-4" />Novo</Button>
```

---

## Filtros

```tsx
<div className="py-4 space-y-3">
  <div className="relative">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
    <Input placeholder="Buscar..." className="pl-9" />
  </div>
  <div className="flex gap-2 flex-wrap">
    <Button size="sm" variant={active ? "default" : "outline"}>
      Filtro ({count})
    </Button>
  </div>
</div>
```

---

## Dialog de Confirmacao

```tsx
<AlertDialog open={!!item} onOpenChange={(open) => !open && setItem(null)}>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Confirmar?</AlertDialogTitle>
      <AlertDialogDescription>Consequencia da acao.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancelar</AlertDialogCancel>
      <AlertDialogAction onClick={confirm}
        className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
        Confirmar
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

---

## Toast

```tsx
import { toast } from "sonner";

toast.success("Sucesso");
toast.error("Erro");
```
