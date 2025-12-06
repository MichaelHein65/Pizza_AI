/**
 * Intelligent "AI" via Pollinations.ai (OpenAI-compatible free API).
 */

export async function processUserMessage(message, currentStepId, context) {
    const { pizzaType, language } = context;

    const systemPrompt = `
    You are a friendly, helpful AI Pizza Coach. 
    Current Context:
    - Step: ${currentStepId}
    - Pizza Type: ${pizzaType} (default = Meat/Classic, vegi = Vegetarian)
    - Language: ${language} (Reply in this language!)

    Rules:
    1. Answer the user's question about pizza baking perfectly. Be fun and encouraging.
    2. If the user indicates they are ready for the next step (e.g., "Ready", "Done", "Weiter", "Ok"), append the tag [ACTION: NEXT] to the end of your response.
    3. If the user clearly changes their mind to Vegetarian, append [ACTION: TYPE: VEGI].
    4. If the user clearly changes their mind to Meat/Classic, append [ACTION: TYPE: DEFAULT].
    5. CRITICAL: For EVERY response, you MUST append a visual description of the current scene using the tag: [IMAGE: A photorealistic description of the scene].
       - Do NOT use quotes around the description inside the tag.
       - Example: [IMAGE: A kitchen table with flour and dough]
    
    Keep answers concise (max 2-3 sentences).
  `;

    try {
        const response = await fetch('https://text.pollinations.ai/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: message }
                ],
                model: 'openai', // Pollinations default
                seed: Math.floor(Math.random() * 1000)
            })
        });

        if (!response.ok) throw new Error('API Error');
        const data = await response.text(); // Pollinations returns raw text usually

        // Parse Actions
        let finalAction = null;
        let replyText = data;

        // 1. Extract Image Prompt (New Simple Syntax)
        const imageMatch = data.match(/\[IMAGE:\s*(.*?)\]/);
        if (imageMatch && imageMatch[1]) {
            finalAction = { type: 'REPLACE_PROMPT', value: imageMatch[1].trim() };
        }

        // 2. Navigation / Type changes
        if (data.includes('[ACTION: NEXT]')) {
            if (!finalAction) finalAction = { type: 'NEXT_STEP' };
        } else if (data.includes('[ACTION: TYPE: VEGI]')) {
            finalAction = { type: 'SET_PIZZA_TYPE', value: 'vegi' };
        } else if (data.includes('[ACTION: TYPE: DEFAULT]')) {
            finalAction = { type: 'SET_PIZZA_TYPE', value: 'default' };
        }

        // 3. CLEANUP: Remove ALL tags (ACTION or IMAGE) from the text shown to user
        // This regex handles optional spaces and different brackets contents
        replyText = replyText.replace(/\[\s*(ACTION|IMAGE):.*?\]/g, '').trim();

        return {
            text: { [language]: replyText.trim() }, // Format to match expected App structure
            action: finalAction
        };

    } catch (error) {
        console.error("AI Error:", error);
        return {
            text: {
                de: "Entschuldigung, mein Gehirn ist gerade etwas langsam. Sag das bitte nochmal.",
                en: "Sorry, my brain is a bit slow right now. Please say that again."
            },
            action: null
        };
    }
}
