import React from 'react';
import {StatusBar as RNStatusBar} from 'react-native';
import {isLightThemeEnabled} from '../../Themes/Colors';

export interface Props {
  backgroundColor?: string;
  dark?: boolean;
  translucent?: boolean;
}

const StatusBar: React.FC<Props> = ({backgroundColor, dark, translucent}) => {
  return (
    <RNStatusBar
      backgroundColor={backgroundColor}
      barStyle={dark ? 'dark-content' : 'light-content'}
      translucent={translucent}
    />
  );
};

StatusBar.defaultProps = {
  backgroundColor: 'transparent',
  dark: isLightThemeEnabled ? true : false,
  translucent: true,
};

const MemodFuncComponent = React.memo(StatusBar);
export default MemodFuncComponent;
