import React, {useEffect, useState} from 'react';
import {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  StyleProp,
  StyleSheet,
  Text,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  TextStyle,
  TouchableOpacity,
  View,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ViewStyle,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {Check} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

export interface Props {
  item: any;
  style: StyleProp<ViewStyle>;
  textStyle: StyleProp<TextStyle>;
  onPress(item: any): void;
  radioButton: boolean;
  selectedColor: any;
  disabled: boolean;
}

const AttributeRow: React.FC<Props> = ({
  item,
  onPress,
  radioButton,
  style,
  selectedColor,
  textStyle,
  disabled,
}) => {
  const [checked, setchecked] = useState(item.checked);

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
      setchecked(item.checked);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.checked]);

  const getChecked = () => {
    if (radioButton) {
      return item.checked;
    } else {
      return checked;
    }
  };

  return (
    <TouchableOpacity
      disabled={disabled}
      style={[
        styles.container,
        getChecked() && styles.checkedContainer,
        style && style,
        selectedColor && item.checked && {backgroundColor: selectedColor},
      ]}
      onPress={onPressButton}>
      {item.checked ? (
        <Check height={ICON_SIZE.m} width={ICON_SIZE.m} />
      ) : (
        <View style={styles.unCheck} />
      )}

      <Text style={[styles.buttonText, textStyle]}>{item.name}</Text>
    </TouchableOpacity>
  );
};

AttributeRow.defaultProps = {
  disabled: false,
};

let styles = StyleSheet.create({
  container: {
    padding: '5%',
    margin: '0.2%',
    ...BORDERRADIUS,
    flexDirection: 'row',
    alignItems: 'center',
  },
  withCheckBox: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  checkedContainer: {
    backgroundColor: Colors.darkBlue,
  },

  buttonText: {
    color: Colors.white,
    fontFamily: Fonts.regular,
    flex: 1,
    fontSize: FONT_SIZE.small,
    paddingLeft: '5%',
  },
  radioButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '2%',
  },
  checkIcon: {
    height: responsiveHeight(1.2),
    width: responsiveHeight(1.2),
    marginHorizontal: responsiveWidth(2),
  },
  unCheck: {
    height: ICON_SIZE.m,
    width: ICON_SIZE.m,
    borderRadius: ICON_SIZE.m / 2,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.dimWhite,
  },
});

export default AttributeRow;
