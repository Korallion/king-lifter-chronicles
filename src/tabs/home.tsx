import {useNavigation} from '@react-navigation/native';
import {Button, Text, View} from 'react-native';
import {ExerciseHistory, Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';

export default function Home() {
  const [workouts, setWorkouts] = useStorage('workouts', [] as Workout[]);
  const [exerciseHistory, setExerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );
  const [workoutTags, setWorkoutTags] = useStorage(
    'workoutTags',
    [] as string[],
  );
  const [exerciseTags, setExerciseTags] = useStorage(
    'exerciseTags',
    [] as string[],
  );

  const navigation = useNavigation();

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Home Screen</Text>
      <Button
        title={'Register workout'}
        onPress={() =>
          navigation.navigate('AddWorkout', {
            addWorkout: newWorkout => {
              const newExerciseHistory = {...exerciseHistory};
              const newExerciseTags = [];
              for (const exercise of newWorkout.exercises) {
                console.log('exercise: ', exercise);
                newExerciseTags.push(...exercise.tags);
                const historyEntry = {
                  date: newWorkout.time,
                  sets: exercise.sets,
                };
                if (exercise.name in newExerciseHistory) {
                  newExerciseHistory[exercise.name].workoutHistory.push(
                    historyEntry,
                  );
                } else {
                  newExerciseHistory[exercise.name] = {
                    name: exercise.name,
                    tags: exercise.tags,
                    workoutHistory: [historyEntry],
                  };
                }
              }
              console.log('newExerciseTags: ', newExerciseTags);
              console.log('newWorkout.tags: ', newWorkout.tags);
              setWorkoutTags([
                ...new Set([...workoutTags, ...newWorkout.tags]),
              ]);
              setExerciseTags([
                ...new Set([...exerciseTags, ...newExerciseTags]),
              ]);
              setWorkouts([...workouts, newWorkout]);
              setExerciseHistory(newExerciseHistory);
            },
          })
        }></Button>
    </View>
  );
}
