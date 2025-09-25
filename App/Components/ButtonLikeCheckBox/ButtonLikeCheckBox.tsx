import React, {useEffect, useState} from 'react';
import {
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Tick} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

export interface Props {
  item?: any;

  style?: StyleProp<ViewStyle>;

  textStyle?: StyleProp<TextStyle>;
  onPress?(item: any): void;
  radioButton?: boolean;
  type?: 'withCheckBox' | 'simple';
  selectedColor?: any;
  disabled?: boolean;
  changecontainer?: boolean;
  from?: any;
  usedIn?: any;
}

const ButtonLikeCheckBox: React.FC<Props> = ({
  item,
  onPress,
  radioButton,
  type,
  style,
  disabled,
  selectedColor,
  changecontainer,
  textStyle,
  from,
  usedIn,
}) => {
  const [checked, setchecked] = useState(item?.checked);

  const onPressButton = () => {
    if (radioButton) {
      onPress(item);
    } else {
      setchecked((p) => !p);
      onPress(item);
    }
  };

  useEffect(() => {
    if (!radioButton) {
      setchecked(item?.checked);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.checked]);

  const getChecked = () => {
    if (radioButton) {
      return item.checked;
    } else {
      return checked;
    }
  };

  return (
    <TouchableOpacity
      disabled={disabled || !onPress}
      style={[
        changecontainer ? styles.containerChange : styles.container,
        getChecked() ? styles.checkedContainer : {},
        radioButton ? styles.radioButton : null,
        type === 'withCheckBox' && styles.withCheckBox,
        style && style,
        type !== 'withCheckBox' &&
        selectedColor &&
        item?.checked &&
        changecontainer
          ? {
              backgroundColor: selectedColor,
              borderWidth: 0,
            }
          : [
              usedIn !== 'ShowFeatures' &&
                item?.checked &&
                styles?.featureSelectedColor,
              changecontainer && {borderWidth: 0},
            ],
      ]}
      onPress={onPressButton}>
      <Text
        style={[
          styles.buttonText,
          textStyle,
          type === 'withCheckBox' && getChecked() && {color: selectedColor},
        ]}>
        {from === 'filterList'
          ? (item.name = item?.name?.replace(/\r\n/gi, '').trim())
          : item?.name?.replace(/^\s+|\s+$/g, '')}
      </Text>

      {type === 'withCheckBox' && getChecked() && (
        <View style={styles?.tickView}>
          <Tick
            color={Colors.white}
            width={responsiveWidth(3.5)}
            height={responsiveHeight(2.5)}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};

ButtonLikeCheckBox.defaultProps = {
  type: 'simple',
  disabled: false,
};

let styles = StyleSheet.create({
  container: {
    backgroundColor: Colors?.darkBlack,
    padding: '3%',
    margin: '0.6%',
    ...BORDERRADIUS,
  },
  withCheckBox: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  checkedContainer: {
    backgroundColor: Colors.darkBlue,
  },
  containerChange: {
    flexDirection: 'row',
    backgroundColor: Colors.primaryBorderColor,
    margin: '0.1%',
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(1),
    ...BORDERRADIUS,
  },
  buttonText: {
    color: 'white',
    fontFamily: Fonts.regular,
    textTransform: 'uppercase',
    fontSize: responsiveHeight(1.8),
    marginVertical: responsiveHeight(0.5),
  },
  radioButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '2%',
  },
  featureSelectedColor: {
    borderWidth: responsiveFontSize(0.2),
    borderColor: Colors?.NewPrimaryColor,
  },
  tickView: {
    paddingHorizontal: responsiveWidth(4),
  },
});

export default ButtonLikeCheckBox;
