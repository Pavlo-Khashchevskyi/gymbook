import mongoose from 'mongoose';

const integer = {
  validator: Number.isInteger,
  message: '{PATH} must be an integer',
};

// Embedded: no own collection, lives inside a plan
const exerciseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    sets: {
      type: Number,
      required: true,
      min: 1,
      validate: integer,
    },
    reps: {
      type: Number,
      required: true,
      min: 1,
      validate: integer,
    },
    weight: {
      type: Number,
      min: 0,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  { _id: false }, // exercises don't need their own id for MVP
);

const workoutPlanSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    trainerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    exercises: {
      type: [exerciseSchema],
      validate: {
        validator: (exercises: unknown[]) => exercises.length > 0,
        message: 'Plan must have at least 1 exercise',
      },
    },
  },
  { timestamps: true },
);

export const WorkoutPlan = mongoose.model('WorkoutPlan', workoutPlanSchema);
export type WorkoutPlanDoc = mongoose.InferSchemaType<typeof workoutPlanSchema>;
