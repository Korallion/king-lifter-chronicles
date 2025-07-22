import {useNavigation} from '@react-navigation/native';
import {ScrollView} from 'react-native';
import {Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';
import {colors} from '../constants';
import AppText from '../components/AppText';
import AppView from '../components/AppView';
import AppButton from '../components/AppButton';
import AppScrollView from '../components/AppScrollView';

export default function Workouts() {
  const [workouts, setWorkouts] = useStorage('workouts', [] as Workout[]);
  const navigation = useNavigation();

  return (
    <AppScrollView>
      <AppButton
        title={'Register workout'}
        onPress={() => navigation.navigate('AddWorkout')}
      />
      <AppText>Workout History</AppText>
      {workouts.map((workout, index) => {
        return (
          <AppView key={index}>
            <AppText>Workout name: {workout.name}</AppText>
            <AppText>Num exercises: {workout.exercises.length}</AppText>
            <AppButton
              title={'delete workout'}
              onPress={() => {
                const newWorkouts = [...workouts];
                newWorkouts.splice(index, 1);
                setWorkouts(newWorkouts);
              }}
            />
          </AppView>
        );
      })}
    </AppScrollView>
  );
}
