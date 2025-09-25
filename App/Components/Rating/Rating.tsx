import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Star} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  rating?: number;
  size?: number;
  color?: string;
  type?: 'Rate' | 'Text';
  onRate?(value: number): void;
  disabled?: boolean;
  text?: string;
  ratingStyle?: StyleProp<ViewStyle>;
}

const Rating: React.FC<Props> = ({
  color,
  rating,
  size,
  type,
  onRate,
  disabled,
  ratingStyle,
  text,
}) => {
  const rateButton = (index: any) => {
    const onRateButtonPressed = () => {
      onRate(index + 1);
    };
    return (
      <TouchableOpacity
        key={index}
        style={[ratingStyle]}
        disabled={disabled}
        onPress={onRateButtonPressed}>
        <Star
          height={size + responsiveFontSize(2)}
          width={size + responsiveFontSize(2)}
          color={rating > index ? color || Colors.white : Colors.grey}
        />
      </TouchableOpacity>
    );
  };
  return type === 'Text' ? (
    <View style={styles.ratingContainer}>
      <Star
        style={{marginHorizontal: '2%'}}
        height={size}
        width={size}
        color={Colors.lightYellow}
        fill={Colors.white}
      />

      {!rating && text ? (
        <Text style={[styles.smallText, {color: color, fontSize: size}]}>
          {text}
        </Text>
      ) : (
        <Text style={[styles.smallText, {color: color, fontSize: size}]}>
          {(rating && rating.toFixed(1)) || 'N/A'}
        </Text>
      )}
    </View>
  ) : (
    <View style={styles.ratingView}>
      {new Array(5).fill(0).map((item, index) => rateButton(index))}
    </View>
  );
};

Rating.defaultProps = {
  size: FONT_SIZE.medium,
  type: 'Text',
  color: Colors.white,
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'grey',
  },

  ratingContainer: {flexDirection: 'row', alignItems: 'center'},
  smallText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
  },
  ratingView: {flexDirection: 'row', alignItems: 'center'},
});

export default Rating;
