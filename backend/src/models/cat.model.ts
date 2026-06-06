import mongoose from "mongoose";
import type { ICat } from "../types/cats.types.ts";

let catSchema = new mongoose.Schema<ICat>({
  name: {
    type: String,
    required: true,
  },
  breed: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  kidsFriendly: {
    type: Boolean,
    default: true,
  },
  apartmentFriendly: {
    type: Boolean,
    default: true,
  },
  lifeSpan: {
    type: Number,
    default: 1,
  },
  energyLevel: {
    type: String,
    required: true,
  },
  image: {
    type: String,
  },
  color: {
    type: String,
  },
},{
    timestamps: true
});


let CatModel = mongoose.model("Cat",catSchema);

export default CatModel;