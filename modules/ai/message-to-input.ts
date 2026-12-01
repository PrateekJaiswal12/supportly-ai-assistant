import { assistant, user, type AgentInputItem } from "@openai/agents";
import { Message, MESSAGE_ROLE } from "@/lib/generated/prisma/browser";


export function messageToAgentInput(messages: Message[]): AgentInputItem[] {
  return messages.map((message) => {
    if (message.role === MESSAGE_ROLE.USER) {
      return user(message.content);
    }
    
    return assistant(message.content);
  });

}