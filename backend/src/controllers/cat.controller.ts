import type { Request, Response } from "express";
import mongoose from "mongoose";
import {
  createCatService,
  getAllCatsService,
  getSingleCat,
  recommendService,
  searchCatsService,
} from "../services/cat.service.ts";

const createCatController = async (req: Request, res: Response) => {
  try {
    const cat = await createCatService(req.body);

    res.status(201).json({
      success: true,
      message: "Cat created successfully",
      data: cat,
    });
  } catch (err) {
    console.error("Error creating cat:", err);

    res.status(500).json({
      success: false,
      message: "Failed to create cat",
    });
  }
};

const getAllCatsController = async (_req: Request, res: Response) => {
  try {
    const cats = await getAllCatsService();

    res.status(200).json({
      success: true,
      message: "Cats fetched successfully",
      data: cats,
    });
  } catch (err) {
    console.error("Error fetching cats:", err);

    res.status(500).json({
      success: false,
      message: "Failed to fetch cats",
    });
  }
};

const getSingleCatController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid cat ID",
      });
    }

    const cat = await getSingleCat(id as string);

    if (!cat) {
      return res.status(404).json({
        success: false,
        message: "Cat not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Cat fetched successfully",
      data: cat,
    });
  } catch (err) {
    console.error("Error fetching cat:", err);

    res.status(500).json({
      success: false,
      message: "Failed to fetch cat",
    });
  }
};

const searchCatController = async (req: Request, res: Response) => {
  try {
    const q = req.query.q as string;

    if (!q?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const cats = await searchCatsService(q);

    res.status(200).json({
      success: true,
      message: "Cats found successfully",
      data: cats,
    });
  } catch (err) {
    console.error("Error searching cats:", err);

    res.status(500).json({
      success: false,
      message: "Failed to search cats",
    });
  }
};

const recommendController = async (req: Request, res: Response) => {
  try {
    const kidsFriendly =
      req.query.kidsFriendly === undefined
        ? undefined
        : req.query.kidsFriendly === "true";

    const apartmentFriendly =
      req.query.apartmentFriendly === undefined
        ? undefined
        : req.query.apartmentFriendly === "true";

    const cats = await recommendService(
      kidsFriendly,
      apartmentFriendly
    );

    res.status(200).json({
      success: true,
      message: "Recommended cats fetched successfully",
      data: cats,
    });
  } catch (err) {
    console.error("Error fetching recommendations:", err);

    res.status(500).json({
      success: false,
      message: "Failed to fetch recommendations",
    });
  }
};

export {
  createCatController,
  getAllCatsController,
  getSingleCatController,
  searchCatController,
  recommendController,
};