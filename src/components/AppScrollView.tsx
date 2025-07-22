import {ScrollView, ViewProps} from 'react-native';
import {colors} from '../constants';

export default function AppScrollView({style, ...props}: ViewProps) {
  return (
    <ScrollView
      style={[{backgroundColor: colors.background}, style]}
      {...props}>
      {props.children}
    </ScrollView>
  );
}
