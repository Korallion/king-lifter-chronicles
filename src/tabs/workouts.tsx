import {useNavigation} from '@react-navigation/native';
import {Button, ScrollView} from 'react-native';
import {Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';
import {colors} from '../constants';
import AppText from '../components/AppText';
import AppView from '../components/AppVIew';

export default function Workouts() {
  const [workouts, setWorkouts] = useStorage('workouts', [] as Workout[]);
  const navigation = useNavigation();

  return (
    <ScrollView style={{backgroundColor: colors.background}}>
      <Button
        title={'Register workout'}
        onPress={() => navigation.navigate('AddWorkout')}></Button>
      <AppText>Workout History</AppText>
      {workouts.map((workout, index) => {
        return (
          <AppView key={index}>
            <AppText>Workout name: {workout.name}</AppText>
            <AppText>Num exercises: {workout.exercises.length}</AppText>
            <Button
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
    </ScrollView>
  );
}
