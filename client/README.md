# Personal AI Assistant - Frontend

A responsive frontend chat application built with **React + TypeScript** that serves as a personal AI assistant, focusing on **travel planning** and **gift recommendations**. The AI assistant integrates with LLM APIs (OpenAI, Claude, Gemini) to provide interactive, context-aware guidance.

---

## **Demo**

A working demo is deployed at:

---

## **Features**

- **AI Chat Assistant** for:
  - Travel planning (destinations, budgets, itineraries, tips)
  - Gift recommendations (recipient info, occasions, budget)
- **Responsive UI** for desktop and mobile
- **Context-aware conversation** with follow-up questions
- **Summary feature** to display recommendations
- **Conversation history** stored locally during the session
- **Loading indicators** for AI processing
- **Realtime AI message streaming**
- **Light/Dark mode toggle**



---

## **Tech Stack**

- React + TypeScript
- UI Libraries: Material-UI 
- Axios / Fetch for API calls
- Socket.IO / WebSockets for realtime AI responses
- Day.js for date handling
- UUID for unique keys

---

## **Getting Started**

### **Prerequisites**

- Node.js **v22**
- npm (comes with Node.js)
- Git

Verify installation:

```bash
node -v
npm -v
git --version
```

### **1. Clone the Repository**

`git clonehttps://github.com/akitty2518/PersonalAiAssisant.git`

`cd PersonalAiAssisant`

----------

### **2. Install Dependencies**

`npm install` 

----------

### **3. Setup Environment Variables**

Create a `.env` file in the root:

`touch .env` 

Add your API keys and base URL:

`REACT_APP_OPENAI_API_KEY=your_openai_api_key
REACT_APP_CLAUDE_API_KEY=your_claude_api_key
REACT_APP_GEMINI_API_KEY=your_gemini_api_key
REACT_APP_BASE_URL=http://localhost:3000` 

> **Note:** Environment variables must start with `REACT_APP_` for React to access them.

----------

### **4. Run the Development Server**

`npm start` 

-   Opens at [http://localhost:3000](http://localhost:3000)
    
-   Hot reload enabled for live updates
    

----------

## **Usage**

1.  Start the server with `npm start`.
    
2.  Open the app in your browser.
    
3.  Start chatting with the AI assistant:
    
    -   For travel: provide destination, dates, budget, and preferences.
        
    -   For gifts: provide recipient info, occasion, and budget.
        
4.  View conversation summary after finishing the chat. 

## **Future Improvements**

-   **Multi-Threaded Conversations**  
    Currently, all chats are maintained in a single thread. In the future, we plan to implement multiple chat threads so users can have separate conversations for different topics (e.g., travel planning, gift recommendations) while keeping context for each thread intact.
    
-   **Attachments Support**  
    Allow users to upload files, images, or documents within the chat. This will help the AI provide more context-aware recommendations (e.g., analyzing images for gift ideas or travel documents).
    
-   **Voice Input / Speech-to-Text**  
    Enable users to send messages via voice input for a more interactive and hands-free experience.
    
-   **Export / Share Options**  
    Allow exporting conversation summaries, travel plans, or gift recommendations as PDF or sharing via email/social media.
    
-   **Realtime Notifications**  
    Notify users of new AI responses or messages in multiple threads.
    
-   **UI/UX Improvements**  
    Add animations, interactive cards for recommendations, and visual indicators for attachments or AI processing.