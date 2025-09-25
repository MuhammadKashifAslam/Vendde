import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
export interface Props {
  item: any;
  onPress(): void;
  selectedItemForTime: any;
  style?: StyleProp<ViewStyle>;
  selectedStyle?: string;
  unSelectedStyle?: string;
}

const TimePick: React.FC<Props> = ({
  item,
  selectedItemForTime,
  style,
  onPress,
  selectedStyle,
  unSelectedStyle,
}) => {
  const isSelected = () => {
    return selectedItemForTime === item?.id;
  };
  return (
    <View>
      <TouchableOpacity
        style={[
          styles.touchAbleStyle,
          isSelected() && styles.onPressToChange,
          unSelectedStyle || selectedStyle
            ? {backgroundColor: isSelected() ? selectedStyle : unSelectedStyle}
            : null,
          style,
        ]}
        onPress={onPress}>
        <Text style={styles.TextStyle}>{item?.title}</Text>

        {item?.time && <Text style={styles.timeStyle}>{item?.time}</Text>}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  onPressToChange: {
    color: Colors.primaryButton,
    borderColor: Colors?.NewPrimaryColor,
    borderWidth: responsiveFontSize(0.2),
  },
  TextStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    textTransform: 'capitalize',
    fontFamily: Fonts?.bold,
  },
  timeStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    marginTop: responsiveHeight(1),
  },
  touchAbleStyle: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: responsiveHeight(1),
    height: responsiveHeight(12),
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.03)',
    ...BORDERRADIUSNew,
  },
});
export default TimePick;
