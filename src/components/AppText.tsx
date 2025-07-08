import {Text, TextProps} from 'react-native';
import {colors} from '../constants';

export default function AppText({style, ...props}: TextProps) {
  return (
    <Text style={[{color: colors.text}, style]} {...props}>
      {props.children}
    </Text>
  );
}
