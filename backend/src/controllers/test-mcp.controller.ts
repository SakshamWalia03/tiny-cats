import type { Request, Response } from "express";
import { getMcpClient } from "../services/mcp.service.ts";
import { generateAiResponse } from "../services/gemini.service.ts";
export const testMcpController = async (req: Request, res: Response) => {
  try {
    const { kidsFriendly, apartmentFriendly } = req.body;

    const client = await getMcpClient();

    const result = await client.callTool({
      name: "recommend_cats",
      arguments: {
        kidsFriendly,
        apartmentFriendly,
      },
    });

    const catsData = result.content.find(
      (item) => item.type === "text"
    )?.text;

    const prompt = `
Available Cats:
${catsData}

Recommend the best cat breed and explain why.
`;

    const aiResponse = await generateAiResponse(prompt);

    return res.status(200).json({
      success: true,
      message: "MCP Server working",
      data: aiResponse,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to call MCP tool",
    });
  }
};