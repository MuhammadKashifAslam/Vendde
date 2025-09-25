import React, {useEffect, useState} from 'react';
import {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ViewStyle,
} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {ArrowButton} from '..';
import {Colors, Fonts} from '../../Themes';
import {FONT_SIZE} from '../../Constants';

export interface Props {
  onPress(): void;
  style: StyleProp<ViewStyle>;
  textStyle: any;
  opened: any;
}

const SeeMore: React.FC<Props> = ({onPress, style, textStyle, opened}) => {
  const [isOpened, setisOpened] = useState(false);
  useEffect(() => {
    setisOpened(opened);
  }, [opened]);

  const onPressed = () => {
    setisOpened((p) => !p);
    onPress();
  };

  return (
    <TouchableOpacity style={[styles.seeMoreButton, style]} onPress={onPressed}>
      <Text style={[styles.seeMore, textStyle]}>
        {isOpened ? 'Show less' : 'Show more'}
      </Text>
      <ArrowButton
        color={Colors.white}
        size={responsiveFontSize(5)}
        type={isOpened ? 'up' : 'down'}
      />
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'grey',
  },
  seeMoreButton: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  seeMore: {
    fontSize: FONT_SIZE.large,
    color: Colors.lightText,
    fontFamily: Fonts.bold,
  },
});

const MemodFuncComponent = React.memo(SeeMore);
export default MemodFuncComponent;
