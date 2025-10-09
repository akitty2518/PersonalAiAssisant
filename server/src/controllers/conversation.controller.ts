import { Request, Response } from "express";
import { createConversation, getConversation } from "../assistant/assistant";

const generateConversationId = async (req: Request, res: Response) => {
  try {
    const conversationId = await createConversation();
    const id = conversationId.id;
    res.status(200).json({ conversationId: id });
    return;
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create conversation" });
    return;
  }
};

const getConversationById = async (req: Request, res: Response) => {
  try {
    const conversationId = req.params.id;
    const conversation = await getConversation(conversationId);
    const formatResponse = conversation.map((item: any) => {
      return { id: item.id, role: item.role, message: item?.content[0]?.text };
    });
    res.status(200).json(formatResponse);
    return;
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get chats" });
    return;
  }
};

export { generateConversationId, getConversationById };
