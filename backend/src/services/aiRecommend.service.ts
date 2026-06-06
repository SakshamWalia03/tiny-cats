import { recommendService } from "./cat.service.ts";
import { generateAiResponse } from "./gemini.service.ts";

export const aiRecommendService = async (
  kidsFriendly: boolean,
  apartmentFriendly: boolean,
) => {
  let matchCatsFromDb = await recommendService(kidsFriendly, apartmentFriendly);

  const prompt = `
    You are an expert Feline Adoption Counselor and Cat Behaviorist. Your goal is to help a family find the perfect cat from our available database.

    ### Client Profile
    - Requires a Kids-Friendly cat: ${kidsFriendly}
    - Requires an Apartment-Friendly cat: ${apartmentFriendly}

    ### Available Cats (Database Matches)
    Below is the JSON list of cats currently available that match the client's criteria. You MUST ONLY recommend cats from this specific list. Do not invent new cats or recommend breeds not listed here.

    ${JSON.stringify(matchCatsFromDb, null, 2)}

    ### Task
    Please analyze the available cats and provide a detailed, engaging comparison to help the client make a decision. Structure your response exactly as follows:

    1. **Top Contenders**: Highlight the top 2 or 3 best matches from the list, using their actual names and breeds.
    2. **Head-to-Head Comparison**: Compare the top contenders based on:
    - Energy Levels & Playfulness
    - Care & Grooming Needs
    - Personality traits (based on their descriptions)
    3. **The Final Verdict**: Make a definitive recommendation on which specific cat is the absolute best fit for their lifestyle and why.

    Make the tone warm, professional, and encouraging.
    `;

  const aiResponse = await generateAiResponse(prompt);

  return aiResponse;
};
