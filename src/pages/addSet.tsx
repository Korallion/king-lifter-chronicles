import {useNavigation, type StaticScreenProps} from '@react-navigation/native';
import {useState} from 'react';
import {Button, Text, TextInput, View} from 'react-native';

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
    <View>
      <Text>Exercise: Name of exercise here</Text>
      <Text>Reps</Text>
      <TextInput
        inputMode="numeric"
        defaultValue={String(reps)}
        onChangeText={text => setReps(Number(text))}
      />
      <Text>Weight</Text>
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
    </View>
  );
}
