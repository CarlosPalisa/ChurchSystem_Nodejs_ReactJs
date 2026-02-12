/* File: src/models/familyGroup.js */
import { Schema, model } from "mongoose";

const familyGroupsSchema = new Schema(
  {
    father: {
      type: Schema.Types.ObjectId,
      ref: "Member",
      required: true
    },

    mother: {
      type: Schema.Types.ObjectId,
      ref: "Member",
      required: false
    },

    childrenUp18: [
      {
        type: Schema.Types.ObjectId,
        ref: "Member"
      }
    ],

    childrenUnder18: [
      {
        name: {
          type: String,
          required: true,
          trim: true
        },
        age: {
          type: Number,
          required: true,
          min: 0,
          max: 17
        }
      }
    ]
  },
  {
    timestamps: true
  }
);

export default model("FamilyGroup", familyGroupsSchema);
 
