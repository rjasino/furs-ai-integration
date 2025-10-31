export async function checkSimilarity(text1, text2) {
  const response = await fetch("http://localhost:3000/api/similarity", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text1, text2 }),
  });

  return response.json();
}
