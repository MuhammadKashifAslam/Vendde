import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {Close, Range} from '../../Images/SVGIcons/SvgIcons';
import {DamageItem} from '../../Models/Vehicle';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import ArrowButton from '../ArrowButton/ArrowButton';

export interface Props {
  item: DamageItem;
  onPress?(item: any): void;
  onRemoveItem?(item: any): void;
  style?: StyleProp<ViewStyle>;
}

const DamageListRow: React.FC<Props> = ({
  item,
  onPress,
  style,
  onRemoveItem,
}) => {
  const onItemPressed = () => {
    onPress(item);
  };

  const onCrossPressed = () => {
    onRemoveItem(item);
  };

  return (
    <TouchableOpacity disabled={!onPress} onPress={onItemPressed}>
      <LinearGradient
        style={[styles.container, style]}
        colors={
          item?.isFixed
            ? Colors.primaryGradient
            : Colors.primaryGradientUnselected
        }
        start={{x: 0.01, y: 0.5}}
        end={{x: 1, y: 0.5}}>
        <Text numberOfLines={1} style={styles.text}>
          {item?.name}
        </Text>

        {!onRemoveItem && !item?.isFixed && (
          <ArrowButton style={styles.arrowButton} size={ICON_SIZE?.m} />
        )}
        {item?.isFixed ? (
          <View style={styles.settingIcon}>
            <Range
              height={responsiveFontSize(2)}
              width={responsiveFontSize(2)}
            />
          </View>
        ) : null}

        {onRemoveItem && (
          <TouchableOpacity style={styles.crossButton} onPress={onCrossPressed}>
            <Close
              fill={Colors.white}
              height={ICON_SIZE.ml}
              width={ICON_SIZE.ml}
            />
          </TouchableOpacity>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: '3%',
    backgroundColor: 'rgba(82,82,82,0.25)',
    height: responsiveHeight(5),
    width: '93%',
    marginTop: responsiveHeight(0.2),
    borderRadius: responsiveFontSize(0.7),

    alignSelf: 'center',
  },
  settingIcon: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    height: '100%',
    justifyContent: 'center',
    paddingHorizontal: '4%',
  },
  crossButton: {
    paddingLeft: responsiveWidth(10),
    paddingRight: responsiveWidth(3),

    height: '100%',
    justifyContent: 'center',
  },

  elevation: {
    borderBottomWidth: responsiveHeight(0.2),
    borderColor: Colors.grey,
    //    ...ELEVATION,
  },
  text: {
    color: Colors.white,
    fontFamily: Fonts.regular,
    width: responsiveWidth(10),
    paddingRight: responsiveWidth(2),
    fontSize: FONT_SIZE.small,
    flex: 1,
    paddingLeft: responsiveWidth(2),
  },
  arrowButton: {
    paddingRight: '3%',
  },
  bullet: {
    height: responsiveHeight(0.7),
    width: responsiveHeight(0.7),
    borderRadius: responsiveHeight(0.7) / 2,
    backgroundColor: Colors.primaryButton,
  },
});

export default DamageListRow;
