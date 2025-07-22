import {useNavigation, type StaticScreenProps} from '@react-navigation/native';
import {useState} from 'react';
import {TextInput} from 'react-native';
import {useStorage} from '../storage/mmkvStorage';
import AppView from '../components/AppView';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import AppScreen from '../components/AppScreen';

type Props = StaticScreenProps<{
  chosenTags: string[];
  setExerciseTags: (newTags: string[]) => void;
}>;

export default function AddExerciseTags({route}: Props) {
  const [chosenTags, setChosenTags] = useState(route.params.chosenTags);
  const [newTagText, setNewTagText] = useState('');
  const navigation = useNavigation();

  const [exerciseTags] = useStorage('exerciseTags', [] as string[]);

  return (
    <AppScreen>
      <AppText>Used Tags</AppText>
      {chosenTags.map((tag, index) => (
        <AppButton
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
      <AppButton
        title="Add Tag"
        onPress={() => {
          setChosenTags([...chosenTags, newTagText]);
          setNewTagText('');
        }}
      />
      <AppText>Availale Tags</AppText>
      {exerciseTags
        .filter(exerciseTag => !chosenTags.includes(exerciseTag))
        .map((exerciseTag, index) => (
          <AppButton
            key={index}
            title={exerciseTag}
            onPress={() => setChosenTags([...chosenTags, exerciseTag])}
          />
        ))}
      <AppButton
        title="Submit"
        onPress={() => {
          route.params.setExerciseTags(chosenTags);
          navigation.goBack();
        }}
      />
    </AppScreen>
  );
}
