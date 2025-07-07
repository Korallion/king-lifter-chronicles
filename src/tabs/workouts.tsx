import {useNavigation} from '@react-navigation/native';
import {Button, ScrollView, Text, View} from 'react-native';
import {Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';

export default function Workouts() {
  const [workouts, setWorkouts] = useStorage('workouts', [] as Workout[]);
  const navigation = useNavigation();

  return (
    <ScrollView>
      <Button
        title={'Register workout'}
        onPress={() => navigation.navigate('AddWorkout')}></Button>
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
