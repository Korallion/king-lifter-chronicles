import {useNavigation} from '@react-navigation/native';
import type {StaticScreenProps} from '@react-navigation/native';
import {useRef, useState} from 'react';
import {FlatList, TextInput} from 'react-native';
import {ExerciseHistory} from '../types';
import {useStorage} from '../storage/mmkvStorage';
import AppView from '../components/AppView';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import AppScreen from '../components/AppScreen';

type Props = StaticScreenProps<{
  addExercise: (exerciseName: string, exerciseTags?: string[]) => void;
}>;

export default function AddExercise({route}: Props) {
  const [exerciseName, setExerciseName] = useState('');
  const [exerciseTags, setExerciseTags] = useState<string[]>([]);
  const navigation = useNavigation();
  const inputRef = useRef<TextInput>(null);
  const [exerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );

  return (
    <AppScreen>
      <AppText>Exercise Select</AppText>
      <TextInput
        ref={inputRef}
        defaultValue="type new exercise name"
        selectTextOnFocus
        onChangeText={text => setExerciseName(text)}
        onPress={() => inputRef?.current?.clear()}
      />
      <AppText>Tags</AppText>
      <AppButton
        title={'Add tags'}
        onPress={() =>
          navigation.navigate('AddExerciseTags', {
            chosenTags: exerciseTags,
            setExerciseTags: (newTags: string[]) => {
              setExerciseTags(newTags);
            },
          })
        }
      />
      {exerciseTags.map((tag, index) => (
        <AppButton
          title={tag}
          key={index}
          onPress={() => {
            const reducedTags = [
              ...exerciseTags.slice(0, index),
              ...exerciseTags.slice(index + 1),
            ];
            setExerciseTags(reducedTags);
          }}
        />
      ))}
      <AppButton
        title="Submit"
        onPress={() => {
          route.params.addExercise(exerciseName, exerciseTags);
          navigation.goBack();
        }}
      />
      <FlatList
        renderItem={({item}) => (
          <AppView>
            <AppButton
              title={item.name}
              onPress={() => {
                route.params.addExercise(item.name);
                navigation.goBack();
              }}
            />
          </AppView>
        )}
        data={Object.values(exerciseHistory)}
      />
    </AppScreen>
  );
}
