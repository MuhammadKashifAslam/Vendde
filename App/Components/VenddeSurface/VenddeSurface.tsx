import React from 'react';
import {StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export interface Props {
  firstColor: String;
  lastColor: String;
  type?: boolean;
  style: StyleProp<ViewStyle>;
}

const VenddeSurface: React.FC<Props> = ({
  firstColor,
  lastColor,
  style,
  children,
  type,
}) => {
  return type ? (
    <LinearGradient
      colors={[firstColor, lastColor]}
      start={{x: 0.5, y: 0}}
      end={{x: 0.5, y: 1.5}}
      style={style}>
      {children}
    </LinearGradient>
  ) : (
    <LinearGradient
      colors={[firstColor, lastColor]}
      start={{x: 1, y: 0}}
      end={{x: 1, y: 1}}
      style={style}>
      {children}
    </LinearGradient>
  );
};

// styles
const styles = StyleSheet.create({});

export default VenddeSurface;
