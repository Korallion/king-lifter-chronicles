import {Button, ScrollView} from 'react-native';
import {ExerciseHistory, Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';
import {colors} from '../constants';
import AppText from '../components/AppText';
import AppView from '../components/AppVIew';

export default function Exercises() {
  const [exerciseHistory, setExerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );
  const setWorkouts = useStorage('workouts', [] as Workout[])[1];
  const setExerciseTags = useStorage('exerciseTags', [] as string[])[1];
  const setWorkoutTags = useStorage('workoutTags', [] as string[])[1];

  return (
    <ScrollView style={{backgroundColor: colors.background}}>
      <AppText>Exercise History</AppText>
      {Object.keys(exerciseHistory).map((value, index) => {
        const history = exerciseHistory[value];
        return (
          <AppView key={index}>
            <AppText>{history.name}</AppText>
            {history.workoutHistory.map((entry, entryIndex) => {
              const date = new Date(entry.date);
              return (
                <AppView key={entryIndex}>
                  <AppText>{`date: ${date.getDay()}/${date.getMonth()}/${date.getFullYear()}`}</AppText>
                  {entry.sets.map((set, setIndex) => (
                    <AppView key={setIndex}>
                      <AppText>{`reps: ${set.reps}`}</AppText>
                      <AppText>{`weight: ${set.weight}`}</AppText>
                    </AppView>
                  ))}
                </AppView>
              );
            })}
          </AppView>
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
