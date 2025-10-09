import { Router } from "express";
import {
  generateConversationId,
  getConversationById,
} from "../controllers/conversation.controller";

const conversationRoute = Router();

conversationRoute.get("/id", generateConversationId);

conversationRoute.get("/:id", getConversationById);

export default conversationRoute;
