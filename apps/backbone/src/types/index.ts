export interface AgentResponse {
  agent: string;
  message: string;
  timestamp: string;
}

export interface SSEEvent {
  type: string;
  data: unknown;
}
