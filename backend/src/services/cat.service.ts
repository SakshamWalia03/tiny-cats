import CatModel from "../models/cat.model.ts";

// Create Service
export const createCatService = async (payload: Object) => {
  return await CatModel.create(payload);
};

// Get All Cats Service
export const getAllCatsService = async () => {
  return await CatModel.find();
};

// Get Single cat
export const getSingleCat = async (id: string) => {
  return await CatModel.findById(id);
};

// Search
export const searchCatsService = async (query: string) => {
  return await CatModel.find({
    $or: [
      {
        name: {
          $regex: query,
          $options: "i",
        },
      },
      {
        breed: {
          $regex: query,
          $options: "i",
        },
      },
    ],
  });
};

// Recommend
export const recommendService = async (
  kidsFriendly?: boolean,
  apartmentFriendly?: boolean,
) => {
  const query: Record<string, boolean> = {};

  if (kidsFriendly !== undefined) {
    query.kidsFriendly = kidsFriendly;
  }
  if (apartmentFriendly !== undefined) {
    query.apartmentFriendly = apartmentFriendly;
  }

  return await CatModel.find(query);
};