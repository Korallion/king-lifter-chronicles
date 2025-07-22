import {useNavigation, type StaticScreenProps} from '@react-navigation/native';
import {useState} from 'react';
import {TextInput} from 'react-native';
import AppView from '../components/AppView';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import AppScreen from '../components/AppScreen';

type Props = StaticScreenProps<{
  addSet: (reps: number, weight: number) => void;
  defaultReps?: number;
  defaultWeight?: number;
}>;

export default function AddSet({route}: Props) {
  const [reps, setReps] = useState(route.params.defaultReps ?? 6);
  const [weight, setWeight] = useState(route.params.defaultWeight ?? 0);
  const navigation = useNavigation();
  return (
    <AppScreen>
      <AppText>Exercise: Name of exercise here</AppText>
      <AppText>Reps</AppText>
      <TextInput
        inputMode="numeric"
        defaultValue={String(reps)}
        onChangeText={text => setReps(Number(text))}
      />
      <AppText>Weight</AppText>
      <TextInput
        inputMode="numeric"
        defaultValue={String(weight)}
        onChangeText={text => setWeight(Number(text))}
      />
      <AppButton
        title="Submit"
        onPress={() => {
          route.params.addSet(reps, weight);
          navigation.goBack();
        }}
      />
    </AppScreen>
  );
}
