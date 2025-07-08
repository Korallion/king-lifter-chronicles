import {useNavigation, type StaticScreenProps} from '@react-navigation/native';
import {useState} from 'react';
import {Button, TextInput} from 'react-native';
import {useStorage} from '../storage/mmkvStorage';
import AppView from '../components/AppVIew';
import AppText from '../components/AppText';

type Props = StaticScreenProps<{
  chosenTags: string[];
  setCurrentWorkoutTags: (newTags: string[]) => void;
}>;

export default function AddWorkoutTags({route}: Props) {
  const [chosenTags, setChosenTags] = useState(route.params.chosenTags);
  const [newTagText, setNewTagText] = useState('');
  const navigation = useNavigation();

  const [workoutTags] = useStorage('workoutTags', [] as string[]);

  return (
    <AppView>
      <AppText>Used Tags</AppText>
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
      <AppText>New Tag Name</AppText>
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
      <AppText>Availale Tags</AppText>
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
    </AppView>
  );
}
