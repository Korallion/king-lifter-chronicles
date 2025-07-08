import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {PlatformPressable} from '@react-navigation/elements';
import {useLinkBuilder} from '@react-navigation/native';
import {Image} from 'react-native';
import {colors} from '../constants';
import AppView from '../components/AppVIew';
import AppText from '../components/AppText';

const iconSource = [
  require('../../res/home_icon.png'),
  require('../../res/dumbells_2.png'),
  require('../../res/arm_icon.png'),
];

export function TabBar({state, descriptors, navigation}: BottomTabBarProps) {
  const {buildHref} = useLinkBuilder();

  return (
    <AppView style={{flexDirection: 'row'}}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        // const label =
        //   options.tabBarLabel !== undefined
        //     ? options.tabBarLabel
        //     : options.title !== undefined
        //     ? options.title
        //     : route.name;
        const label = route.name;
        const imageSource = iconSource[index];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        // const onLongPress = () => {
        //   navigation.emit({
        //     type: 'tabLongPress',
        //     target: route.key,
        //   });
        // };

        return (
          <PlatformPressable
            href={buildHref(route.name, route.params)}
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            // onLongPress={onLongPress}
            style={{
              flex: 1,
              height: 100,
              flexDirection: 'column',
              alignContent: 'center',
              justifyContent: 'center',
              backgroundColor: isFocused
                ? colors.lightBackground
                : colors.background,
              borderWidth: 1,
              borderColor: isFocused
                ? colors.brightHighlight
                : colors.highlight,
            }}>
            <Image
              style={{
                alignSelf: 'center',
                tintColor: isFocused ? colors.text : colors.highlight,
              }}
              source={imageSource}
            />
            <AppText
              style={{
                color: isFocused ? colors.text : colors.highlight,
                // height: 80,
                textAlign: 'center',
                textAlignVertical: 'center',
              }}>
              {label}
            </AppText>
          </PlatformPressable>
        );
      })}
    </AppView>
  );
}
