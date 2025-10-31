import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const PORT = process.env.PORT || 3000;
const HF_API_TOKEN = process.env.HF_API_TOKEN;

const app = express();
// Enable CORS for all routes
app.use(
  cors({
    origin: "http://localhost:5173", // Adjust this to your frontend's origin
    methods: "*",
    allowedHeaders: "*",
    credentials: false,
  })
);
app.use(express.json());

// Function to check similarity using Hugging Face
async function checkSimilarity(text1, text2) {
  try {
    const payload = {
      inputs: {
        source_sentence: text1,
        sentences: [text2],
      },
    };
    const response = await fetch(
      "https://router.huggingface.co/hf-inference/models/sentence-transformers/all-MiniLM-L6-v2/pipeline/sentence-similarity",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Hugging Face API error response:", errorText);
      throw new Error(
        `Hugging Face API error: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const data = await response.json();
    //console.log("HF API response:", data);
    // The response is a direct array of embeddings
    return data;
  } catch (error) {
    console.error("Failed to get embedding from Hugging Face:", error);
    throw error;
  }
}

app.post("/api/similarity", async (req, res) => {
  try {
    const { text1, text2 } = req.body;
    console.log("Received texts:", { text1, text2 });

    const similarity = await checkSimilarity(text1, text2);

    res.json({ similarity });
  } catch (error) {
    console.error("Error in /api/similarity:", error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
