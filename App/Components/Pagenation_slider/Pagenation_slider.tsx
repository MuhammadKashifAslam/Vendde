import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from '../../Themes';

export interface Props {
  type?: any;
  numberOfDots?: number;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  onPress?(item): void;
}
const DOT_SIZE = responsiveFontSize(2);

const PagenationSlider: React.FC<Props> = ({
  type,
  numberOfDots,
  style,
  onPress,
}) => {
  const onDotPressed = (index) => {
    onPress(index);
  };
  return (
    <View style={[styles.mainViewOfPaginationSlider, style]}>
      {new Array(numberOfDots).fill(0).map((item, index) => (
        <TouchableOpacity
          onPress={() => {
            onDotPressed(index);
          }}
          disabled={!onPress}
          style={[
            styles.RadioButton,
            type === index + 1 && styles.RadioButtonActive,
          ]}
        />
      ))}
    </View>
  );
};
PagenationSlider.defaultProps = {
  numberOfDots: 5,
};

// styles
const styles = StyleSheet.create({
  RadioButton: {
    margin: responsiveWidth(3),
    width: DOT_SIZE,
    height: DOT_SIZE,
    backgroundColor: Colors.black,
    borderWidth: 0.5,
    borderRadius: DOT_SIZE / 2,
  },

  mainViewOfPaginationSlider: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: responsiveHeight(1),
    marginBottom: '5%',
    marginTop: '8%',
    alignSelf: 'center',
    marginHorizontal: responsiveWidth(20),

    width: '80%',
  },
  RadioButtonActive: {
    backgroundColor: Colors.white,
  },
});

const MemodFuncComponent = React.memo(PagenationSlider);
export default MemodFuncComponent;
