import {useNavigation} from '@react-navigation/native';
import type {StaticScreenProps} from '@react-navigation/native';
import {useRef, useState} from 'react';
import {Button, FlatList, Text, TextInput, View} from 'react-native';
import {MMKVLoader} from 'react-native-mmkv-storage';
import {ExerciseHistory} from '../types';
import {useStorage} from '../storage/mmkvStorage';

const storage = new MMKVLoader().initialize();

type Props = StaticScreenProps<{
  addExercise: (exerciseName: string, exerciseTags?: string[]) => void;
}>;

export default function AddExercise({route}: Props) {
  const [exerciseName, setExerciseName] = useState('');
  const [exerciseTags, setExerciseTags] = useState<string[]>([]);
  const navigation = useNavigation();
  const inputRef = useRef<TextInput>(null);
  const [exerciseHistory, setExerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );

  return (
    <View>
      <Text>Exercise Select</Text>
      <TextInput
        ref={inputRef}
        defaultValue="type new exercise name"
        selectTextOnFocus
        onChangeText={text => setExerciseName(text)}
        onPress={() => inputRef?.current?.clear()}
      />
      <Text>Tags</Text>
      <Button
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
        <Button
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
      <Button
        title="Submit"
        onPress={() => {
          route.params.addExercise(exerciseName, exerciseTags);
          navigation.goBack();
        }}
      />
      <FlatList
        renderItem={({item}) => (
          <View>
            <Button
              title={item.name}
              onPress={() => {
                route.params.addExercise(item.name);
                navigation.goBack();
              }}
            />
          </View>
        )}
        data={Object.values(exerciseHistory)}
      />
    </View>
  );
}
