export interface AiCompletionRequest {
  workspaceId: string;
  requestId: string;
  prompt: string;
  model?: string;
}

export async function handleAiCompletion(req: AiCompletionRequest) {
  if (!req.workspaceId || !req.prompt?.trim()) {
    return { status: 400, error: "workspaceId and prompt are required" };
  }
  return {
    status: 200,
    model: req.model || "gpt-4o-mini",
    workspaceId: req.workspaceId,
    requestId: req.requestId,
  };
}
