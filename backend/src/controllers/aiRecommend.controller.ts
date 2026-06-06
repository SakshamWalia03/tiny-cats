import { type Request, type Response } from "express";
import { aiRecommendService } from "../services/aiRecommend.service.ts";

const aiRecommendController = async (req: Request, res: Response) => {
  try {
    const { kidsFriendly, apartmentFriendly } = req.body;
    if (kidsFriendly === undefined || apartmentFriendly === undefined) {
      return res.status(400).json({
        success: false,
        message: "kidsFriendly and apartmentFriendly are required",
      });
    }

    const result = await aiRecommendService(kidsFriendly, apartmentFriendly);

    return res.status(200).json({
      success: true,
      message: "AI recommendation generated successfully",
      count : result?.length || 0,
      data: result,
    });
  } catch (error) {
    console.error("Error generating AI recommendation:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate AI recommendation",
    });
  }
};

export { aiRecommendController };
