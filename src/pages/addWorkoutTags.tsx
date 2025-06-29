import {useNavigation, type StaticScreenProps} from '@react-navigation/native';
import {useState} from 'react';
import {Button, Text, TextInput, View} from 'react-native';
import {MMKVLoader} from 'react-native-mmkv-storage';
import {useStorage} from '../storage/mmkvStorage';

type Props = StaticScreenProps<{
  chosenTags: string[];
  setCurrentWorkoutTags: (newTags: string[]) => void;
}>;

const storage = new MMKVLoader().initialize();

export default function AddWorkoutTags({route}: Props) {
  const [chosenTags, setChosenTags] = useState(route.params.chosenTags);
  const [newTagText, setNewTagText] = useState('');
  const navigation = useNavigation();

  const [workoutTags] = useStorage('workoutTags', [] as string[]);

  return (
    <View>
      <Text>Used Tags</Text>
      {chosenTags.map((tag, index) => (
        <Button
          title={tag}
          onPress={() =>
            setChosenTags(
              chosenTags.slice(0, index).concat(chosenTags.slice(index + 1)),
            )
          }
        />
      ))}
      <Text>New Tag Name</Text>
      <TextInput
        selectTextOnFocus
        defaultValue={'Add new workout tag name here'}
        onChangeText={text => setNewTagText(text)}
      />
      <Button
        title="Add Tag"
        onPress={() => {
          setChosenTags([...chosenTags, newTagText]);
          setNewTagText('');
        }}
      />
      <Text>Availale Tags</Text>
      {workoutTags
        .filter(workoutTag => !chosenTags.includes(workoutTag))
        .map((workoutTag, index) => (
          <Button
            key={index}
            title={workoutTag}
            onPress={() => setChosenTags([...chosenTags, workoutTag])}
          />
        ))}
      <Button
        title="Submit"
        onPress={() => {
          route.params.setCurrentWorkoutTags(chosenTags);
          navigation.goBack();
        }}
      />
    </View>
  );
}
