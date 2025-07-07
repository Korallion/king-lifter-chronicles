import {useNavigation} from '@react-navigation/native';
import {Button, Text, View} from 'react-native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Home Screen</Text>
      <Button
        title={'Register workout'}
        onPress={() => navigation.navigate('AddWorkout')}></Button>
    </View>
  );
}
