import {useNavigation} from '@react-navigation/native';
import {colors} from '../constants';
import AppText from '../components/AppText';
import AppView from '../components/AppView';
import AppButton from '../components/AppButton';
import App from '../../App';
import AppScreen from '../components/AppScreen';
import {Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';

export default function Home() {
  const navigation = useNavigation();
  const workouts = useStorage('workouts', [] as Workout[])[0];

  const latestWorkoutDate = workouts[0]?.time
    ? new Date(workouts[0]?.time)
    : 'No workout data found';
  return (
    <AppScreen
      style={{
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: 40,
      }}>
      {/* <AppText style={{margin: 10}}>Home screen</AppText> */}
      <AppText style={{margin: 20}}>
        Last Workout: {`${latestWorkoutDate}`}
      </AppText>
      <AppButton
        title={'Register workout'}
        onPress={() => navigation.navigate('AddWorkout')}
      />
    </AppScreen>
  );
}
