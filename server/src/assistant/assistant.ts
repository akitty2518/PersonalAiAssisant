import client from "../config/openaiClient";
import { systemPrompt } from "../core/systemPrompt";

export const createConversation = async () => {
  const conversation = await client.conversations.create({
    items: [{ role: "system", content: systemPrompt }],
  });
  return conversation;
};

export const getConversation = async (conversationId: string) => {
  const all: any[] = [];
  let hasMore: boolean | undefined = undefined;

  do {
    const page = await client.conversations.items.list(conversationId, {
      limit: 20,
    });
    all.push(...page.data);
    hasMore = page.has_more ? true : undefined;
  } while (hasMore);

  return all;
};

export const getResponseFromConversation = async ({
  conversationId,
  message,
}: {
  conversationId: string;
  message: string;
}) => {
  console.log(message);
  
  const response = await client.responses.create({
    model: "gpt-4o-mini",
    instructions: systemPrompt,
    input: message,
    conversation: conversationId,
    store: true,
    stream: true,
  });
  return response;
};
