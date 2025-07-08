import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from '../tabs/home';
import AddWorkout from '../pages/addWorkout';
import AddExercise from '../pages/addExercise';
import {StaticParamList} from '@react-navigation/native';
import AddSet from '../pages/addSet';
import Workouts from '../tabs/workouts';
import Exercises from '../tabs/exercises';
import AddExerciseTags from '../pages/addExerciseTags';
import AddWorkoutTags from '../pages/addWorkoutTags';
import {TabBar} from './tabBar';

export const BottomTabStack = createBottomTabNavigator({
  tabBar: props => <TabBar {...props} />,
  screens: {
    Home,
    Workouts,
    Exercises,
  },
  screenOptions: {
    header: () => <></>,
  },
});

export const RootStack = createNativeStackNavigator({
  screens: {
    BottomTabStack,
    AddWorkout,
    AddWorkoutTags,
    AddExercise,
    AddExerciseTags,
    AddSet,
  },
  screenOptions: {
    header: () => <></>,
  },
});

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
