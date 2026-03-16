const GROQ_API = 'https://api.groq.com/openai/v1/chat/completions';

export async function summarizeCommit(commitData) {
  const key = localStorage.getItem('gr_groq_key');
  if (!key) return null;

  const files = commitData.files ?? [];
  const fileList = files
    .slice(0, 20)
    .map(f => `${f.status}: ${f.filename} ` +
              `(+${f.additions} -${f.deletions})`)
    .join('\n');

  const prompt =
    `You are summarizing a Git commit for a developer. ` +
    `Be concise, friendly, and plain English. Max 2 sentences.\n\n` +
    `Commit message: "${commitData.commit.message}"\n\n` +
    `Files changed:\n${fileList}\n\n` +
    `Write a plain English summary of what this commit does:`;

  try {
    const res = await fetch(GROQ_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 100,
        temperature: 0.3,
      }),
    });
    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() ?? null;
  } catch {
    return null;
  }
}