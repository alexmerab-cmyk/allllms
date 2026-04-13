"use client";
"use client";

import { useMemo, useState } from "react";

const categories = [
  {
    title: "Major AI assistants",
    items: [
      { name: "ChatGPT", url: "https://openai.com/chatgpt/", company: "OpenAI" },
      { name: "Claude", url: "https://claude.ai/", company: "Anthropic" },
      { name: "Gemini", url: "https://gemini.google.com/", company: "Google" },
      { name: "Copilot", url: "https://copilot.microsoft.com/", company: "Microsoft" },
      { name: "Perplexity", url: "https://www.perplexity.ai/", company: "Perplexity" },
      { name: "Meta AI", url: "https://www.meta.ai/", company: "Meta" },
      { name: "Grok", url: "https://grok.com/", company: "xAI" },
      { name: "Le Chat", url: "https://chat.mistral.ai/", company: "Mistral AI" },
    ],
  },
];

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return categories.map((cat) => ({
      ...cat,
      items: cat.items.filter((item) =>
        (item.name + item.company).toLowerCase().includes(query.toLowerCase())
      ),
    }));
  }, [query]);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-6">ALLLLMS.COM</h1>

      <input
        placeholder="Search..."
        className="mb-8 p-3 rounded bg-gray-800 w-full"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {filtered.map((cat) => (
        <div key={cat.title}>
          <h2 className="text-2xl mb-4">{cat.title}</h2>

          <div className="grid gap-4 md:grid-cols-2">
            {cat.items.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                className="p-4 border border-gray-700 rounded hover:bg-gray-900"
              >
                <h3 className="text-xl">{item.name}</h3>
                <p className="text-sm text-gray-400">{item.company}</p>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}