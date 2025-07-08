import {useNavigation, type StaticScreenProps} from '@react-navigation/native';
import {useState} from 'react';
import {Button, TextInput} from 'react-native';
import AppView from '../components/AppVIew';
import AppText from '../components/AppText';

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
    <AppView>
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
      <Button
        title="Submit"
        onPress={() => {
          route.params.addSet(reps, weight);
          navigation.goBack();
        }}
      />
    </AppView>
  );
}
