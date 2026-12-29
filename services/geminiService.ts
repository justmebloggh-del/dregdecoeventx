// The Gemini API key lives on the server (see api/chat.ts); the browser never sees it.
const FALLBACK = "I'm sorry, I'm having trouble connecting. Please contact our human consultants directly at +447442852561!";

export const getEventAdvice = async (userPrompt: string): Promise<string> => {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: userPrompt }),
    });
    if (res.status === 429) return 'You have asked a lot of questions in a short time. Please try again in a few minutes, or contact us directly at +447442852561.';
    if (!res.ok) return FALLBACK;
    const data = await res.json();
    return data.text || FALLBACK;
  } catch {
    return FALLBACK;
  }
};
