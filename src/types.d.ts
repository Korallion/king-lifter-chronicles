export type Exercise = {
  name: string;
  tags: string[];
  sets: {
    reps: number;
    weight: number;
  }[];
};

export type ExerciseHistory = {
  [name: string]: {
    name: string;
    tags: string[];
    workoutHistory: {
      date: number;
      sets: {
        reps: number;
        weight: number;
      }[];
    }[];
  };
};

export type Workout = {
  name: string;
  time: number;
  exercises: Exercise[];
  tags: string[];
};
