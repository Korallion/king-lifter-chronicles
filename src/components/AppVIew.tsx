import {View, ViewProps} from 'react-native';
import {colors} from '../constants';

export default function AppView({style, ...props}: ViewProps) {
  return (
    <View style={[{backgroundColor: colors.background}, style]} {...props}>
      {props.children}
    </View>
  );
}
