import {useNavigation} from '@react-navigation/native';
import {Button} from 'react-native';
import {colors} from '../constants';
import AppText from '../components/AppText';
import AppView from '../components/AppVIew';

export default function Home() {
  const navigation = useNavigation();

  return (
    <AppView
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
      }}>
      <AppText>Home Screen</AppText>
      <Button
        title={'Register workout'}
        onPress={() => navigation.navigate('AddWorkout')}></Button>
    </AppView>
  );
}
