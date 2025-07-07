import {Button, ScrollView, Text, View} from 'react-native';
import {ExerciseHistory, Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';

export default function Exercises() {
  const [exerciseHistory, setExerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );
  const setWorkouts = useStorage('workouts', [] as Workout[])[1];
  const setExerciseTags = useStorage('exerciseTags', [] as string[])[1];
  const setWorkoutTags = useStorage('workoutTags', [] as string[])[1];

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
