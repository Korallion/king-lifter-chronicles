import {ScrollView} from 'react-native';
import {ExerciseHistory, Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';
import {colors} from '../constants';
import AppText from '../components/AppText';
import AppView from '../components/AppView';
import AppButton from '../components/AppButton';
import AppScrollView from '../components/AppScrollView';

export default function Exercises() {
  const [exerciseHistory, setExerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );
  const setWorkouts = useStorage('workouts', [] as Workout[])[1];
  const setExerciseTags = useStorage('exerciseTags', [] as string[])[1];
  const setWorkoutTags = useStorage('workoutTags', [] as string[])[1];

  return (
    <AppScrollView>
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
      <AppButton
        title={'Clear workouts'}
        onPress={() => {
          setWorkouts([]);
        }}
      />
      <AppButton
        title={'Clear workout tags'}
        onPress={() => {
          setWorkoutTags([]);
        }}
      />
      <AppButton
        title={'Clear exercises'}
        onPress={() => {
          setExerciseHistory({});
        }}
      />
      <AppButton
        title={'Clear exercise tags'}
        onPress={() => {
          setExerciseTags([]);
        }}
      />
    </AppScrollView>
  );
}
