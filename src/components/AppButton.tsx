import {
  ButtonProps,
  GestureResponderEvent,
  Pressable,
  PressableProps,
  View,
  ViewProps,
} from 'react-native';
import {colors, fontSizes, styling} from '../constants';
import AppText from './AppText';

export default function AppButton({
  title,
  onPress,
}: {
  title: string;
  onPress: ((event: GestureResponderEvent) => void) | null | undefined;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        borderColor: colors.highlight,
        borderWidth: 1,
        borderRadius: styling.borderRadius,
        backgroundColor: colors.background,
        paddingHorizontal: 10,
        paddingVertical: 5,
        maxWidth: 120,
      }}
      android_ripple={{radius: 5, color: 'transparent'}}>
      <AppText
        style={{
          textAlign: 'center',
          textAlignVertical: 'center',
          fontSize: fontSizes.medium,
        }}>
        {title}
      </AppText>
    </Pressable>
  );
}
