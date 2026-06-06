import type { Request, Response } from "express";
import { generateAiResponse } from "../services/gemini.service.ts";

const askAiController = async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }
    const result = await generateAiResponse(prompt);
    return res.status(200).json({
      success: true,
      message: "Response generated successfully",
      data: {
        result,
      },
    });
  } catch (error) {
    console.error("Error generating AI response:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate AI response",
    });
  }
};

export { askAiController };