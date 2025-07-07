import {Button, ScrollView, Text, View} from 'react-native';
import {ExerciseHistory, Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';

export default function Exercises() {
  const [workouts, setWorkouts] = useStorage('workouts', [] as Workout[]);
  const [exerciseHistory, setExerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );
  const [exerciseTags, setExerciseTags] = useStorage(
    'exerciseTags',
    [] as string[],
  );
  const [workoutTags, setWorkoutTags] = useStorage(
    'workoutTags',
    [] as string[],
  );

  return (
    <ScrollView>
      <Text>Exercise History</Text>
      {Object.keys(exerciseHistory).map((value, index) => {
        const history = exerciseHistory[value];
        return (
          <View key={index}>
            <Text>{history.name}</Text>
            {history.workoutHistory.map((entry, entryIndex) => {
              const date = new Date(entry.date);
              return (
                <View key={entryIndex}>
                  <Text>{`date: ${date.getDay()}/${date.getMonth()}/${date.getFullYear()}`}</Text>
                  {entry.sets.map((set, setIndex) => (
                    <View key={setIndex}>
                      <Text>{`reps: ${set.reps}`}</Text>
                      <Text>{`weight: ${set.weight}`}</Text>
                    </View>
                  ))}
                </View>
              );
            })}
          </View>
        );
      })}
      <Button
        title={'Clear workouts'}
        onPress={() => {
          setWorkouts([]);
        }}
      />
      <Button
        title={'Clear workout tags'}
        onPress={() => {
          setWorkoutTags([]);
        }}
      />
      <Button
        title={'Clear exercises'}
        onPress={() => {
          setExerciseHistory({});
        }}
      />
      <Button
        title={'Clear exercise tags'}
        onPress={() => {
          setExerciseTags([]);
        }}
      />
    </ScrollView>
  );
}
