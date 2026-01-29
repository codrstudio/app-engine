# SSE Patterns - Agiliza

> Guia de referencia para implementar Server-Sent Events.

---

## ⚠️ REGRA FUNDAMENTAL

**PROIBIDO POLLING** - Este sistema usa SSE para tempo real.

---

## Canais Existentes

| Canal | Endpoint | Escopo |
|-------|----------|--------|
| `user` | `/events/user/:userId` | Eventos globais do usuario |
| `session` | `/events/session/:sessionId` | Sessao de atendimento |
| `delivery` | `/events/delivery/:deliveryId` | Entrega especifica |
| `deliveries` | `/events/deliveries` | Lista de entregas |
| `whatsapp` | `/events/whatsapp/:instanceName` | Conexao WhatsApp |
| `settlement` | `/events/settlement/:settlementId` | Fechamento motoboy |
| `motoboy` | `/events/motoboy/:motoboyId` | App motoboy |
| `cadastros` | `/events/cadastros` | CRUD cadastros |

---

## Dois Padroes de Eventos

### State Transfer
Payload completo, atualiza state local diretamente:
```typescript
eventSource.addEventListener('status_changed', (e) => {
  const { status } = JSON.parse(e.data);
  setData(prev => prev ? { ...prev, status } : null);
});
```
**Usar quando:** payload pequeno, mudanca critica, sincronizacao imediata.

### Event Notification
Apenas sinaliza, frontend faz refetch:
```typescript
eventSource.addEventListener('item_created', () => {
  refetch();
});
```
**Usar quando:** payload grande, mudanca nao critica, refetch barato.

---

## Backend: Criar Endpoint

**Arquivo:** `backbone/src/routes/events.ts`

```typescript
import { createSSEEndpoint } from './events';

// Endpoint com ID
router.get('/events/meu-canal/:id', createSSEEndpoint({
  channel: 'meu-canal',
  getMetadata: (req) => ({ meuId: req.params.id }),
}));

// Endpoint sem ID (broadcast)
router.get('/events/meu-canal', createSSEEndpoint({
  channel: 'meu-canal',
}));
```

---

## Backend: Emitir Eventos

**Arquivo:** `backbone/src/services/events/meu-canal-events.ts`

```typescript
import { emitToChannel, broadcastToChannel } from '../events.service';

// Para cliente especifico (filtrado por metadata)
export function emitMeuEvento(id: string, data: any) {
  emitToChannel('meu-canal', 'meu_evento',
    { ...data, timestamp: Date.now() },
    (client) => client.meuId === id
  );
}

// Para todos no canal
export function broadcastMeuEvento(data: any) {
  broadcastToChannel('meu-canal', 'meu_evento', {
    ...data,
    timestamp: Date.now(),
  });
}
```

---

## Frontend: Hook Padrao

**Arquivo:** `portal/src/hooks/useMeuCanalEvents.ts`

```typescript
import { useEffect, useState, useRef, useCallback } from 'react';

const BACKBONE_URL = process.env.NEXT_PUBLIC_BACKBONE_URL;

export function useMeuCanalEvents(id: string | null) {
  const [isConnected, setIsConnected] = useState(false);
  const eventSourceRef = useRef<EventSource | null>(null);
  const reconnectRef = useRef<NodeJS.Timeout | null>(null);

  const connect = useCallback(() => {
    if (!id) return;

    const es = new EventSource(`${BACKBONE_URL}/events/meu-canal/${id}`);
    eventSourceRef.current = es;

    es.onopen = () => setIsConnected(true);

    // State Transfer
    es.addEventListener('status_changed', (e) => {
      const data = JSON.parse(e.data);
      // atualizar state local
    });

    // Event Notification
    es.addEventListener('item_created', () => {
      // refetch()
    });

    es.onerror = () => {
      setIsConnected(false);
      es.close();
      eventSourceRef.current = null;
      reconnectRef.current = setTimeout(connect, 5000);
    };
  }, [id]);

  useEffect(() => {
    connect();
    return () => {
      eventSourceRef.current?.close();
      if (reconnectRef.current) clearTimeout(reconnectRef.current);
    };
  }, [connect]);

  return { isConnected };
}
```

---

## Portal: Emitir via API

Quando Portal modifica dados, notifica Backbone:

**Arquivo:** `portal/src/lib/sse-events.ts`

```typescript
const BACKBONE_URL = process.env.NEXT_PUBLIC_BACKBONE_URL;

export async function emitMeuEvento(id: string, data: any) {
  try {
    await fetch(`${BACKBONE_URL}/api/events/meu-canal/evento`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...data }),
    });
  } catch (error) {
    console.error('[SSE] Emit error:', error);
  }
}
```

---

## Payload Padrao

Todos eventos devem incluir `timestamp`:

```typescript
{
  // dados especificos do evento
  entityId: string,
  status?: string,
  changedBy?: string,

  // obrigatorio
  timestamp: number, // Date.now()
}
```

---

## Nomenclatura de Eventos

```
// CRUD
entity_created
entity_updated
entity_deleted

// Status
entity_status_changed

// Acoes
entity_assigned
entity_completed
entity_cancelled

// Batch
bulk_status_changed
```

---

## Checklist de Implementacao

**Backend:**
- [ ] Endpoint GET em `routes/events.ts`
- [ ] Arquivo de emitters em `services/events/`
- [ ] Endpoint POST para Portal emitir (se necessario)

**Frontend:**
- [ ] Hook em `hooks/useMeuCanalEvents.ts`
- [ ] Funcao emit em `lib/sse-events.ts` (se Portal modifica)
- [ ] Cleanup no useEffect return

---

## Erros Comuns

| Erro | Solucao |
|------|---------|
| Polling em vez de SSE | Usar hook SSE + refetch no evento |
| Esqueceu timestamp | Sempre incluir `timestamp: Date.now()` |
| Sem cleanup | Fechar EventSource no useEffect return |
| Reconexao infinita sem delay | Usar `setTimeout(connect, 5000)` |
| State desatualizado | Usar callback `setData(prev => ...)` |
