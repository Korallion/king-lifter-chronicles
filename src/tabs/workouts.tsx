import {useNavigation} from '@react-navigation/native';
import {Button, ScrollView, Text, View} from 'react-native';
import {MMKVLoader} from 'react-native-mmkv-storage';
import {ExerciseHistory, Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';

const storage = new MMKVLoader().initialize();

export default function Workouts() {
  const [workouts, setWorkouts] = useStorage('workouts', [] as Workout[]);
  const [exerciseHistory, setExerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );
  console.log(workouts);
  const navigation = useNavigation();

  return (
    <ScrollView>
      <Button
        title={'Register workout'}
        onPress={() =>
          navigation.navigate('AddWorkout', {
            addWorkout: newWorkout => {
              const newExerciseHistory = {...exerciseHistory};
              for (const exercise of newWorkout.exercises) {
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
              newWorkout.exercises;
              setWorkouts([...workouts, newWorkout]);
              setExerciseHistory(newExerciseHistory);
            },
          })
        }></Button>
      <Text>Workout History</Text>
      {workouts.map((workout, index) => {
        return (
          <View key={index}>
            <Text>Workout name: {workout.name}</Text>
            <Text>Num exercises: {workout.exercises.length}</Text>
            <Button
              title={'delete workout'}
              onPress={() => {
                const newWorkouts = [...workouts];
                newWorkouts.splice(index, 1);
                setWorkouts(newWorkouts);
              }}
            />
          </View>
        );
      })}
    </ScrollView>
  );
}
