import {ViewProps} from 'react-native';
import AppView from './AppView';

export default function AppScreen({style, ...props}: ViewProps) {
  return (
    <AppView
      style={[{padding: 15, flex: 1, flexDirection: 'column'}, style]}
      {...props}>
      {props.children}
    </AppView>
  );
}
