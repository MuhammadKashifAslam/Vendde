import React, {useEffect, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {TextInput} from '..';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {Refresh} from '../../Images/SVGIcons/SvgIcons';
import {IvehicleData} from '../../Models/IvehicleData';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  PICKERBORDERRADIUS,
  PICKER_STYLE,
} from '../../Themes/Helpers';

export interface Props {
  style?: StyleProp<ViewStyle>;

  onVinRefresh?(vin: string): void;
  flowType?: string;
  vehicle_Data: IvehicleData;
}

const VinNumber: React.FC<Props> = ({
  style,
  onVinRefresh,
  flowType,
  vehicle_Data,
}) => {
  const [vinNumber, setvinNumber] = useState('');
  const [disabled, setdisabled] = useState(false);

  useEffect(() => {
    vehicle_Data?.vin ? setvinNumber(vehicle_Data?.vin?.toUpperCase()) : null;

    setdisabled(!!(flowType || vehicle_Data.creationProgress));
  }, [vehicle_Data]);

  const onvinNumberChange = (text) => {
    setvinNumber(text);
  };

  const onIconPressed = () => {
    onVinRefresh(vinNumber);
  };
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>Vin</Text>

      <View style={[styles.optionsView, disabled ? styles.disabled : null]}>
        <TextInput
          placeholder={'Enter Vin Number '}
          placeholderTextColor={Colors.lightText}
          containerStyle={styles.textInput}
          style={styles.textInput}
          autoCapitalize={'characters'}
          onChangeText={onvinNumberChange}
          value={vinNumber}
          maxLength={17}
          editable={!disabled}
        />

        {flowType || vehicle_Data.creationProgress ? null : (
          <TouchableOpacity
            onPress={onIconPressed}
            {...(vinNumber.length !== 17 ? {style: styles.disabled} : null)}
            disabled={vinNumber.length !== 17}>
            <Refresh
              color={Colors.primary}
              heifht={ICON_SIZE.s + responsiveHeight(0.5)}
              width={ICON_SIZE.s + responsiveHeight(0.5)}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    ...BORDERRADIUSNew,
    marginVertical: responsiveHeight(0.2),
  },

  title: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
    textTransform: 'uppercase',
    marginLeft: responsiveWidth(2),
    marginBottom: '1%',
  },
  optionsView: {
    height: PICKER_STYLE.height,
    flexDirection: 'row',
    zIndex: 2,
    marginTop: responsiveHeight(0.5),
    justifyContent: 'space-between',
    alignItems: 'center',
    width: responsiveWidth(92),
    backgroundColor: Colors.pickerNewColor,
    paddingRight: '2%',
    borderColor: Colors.optionsView,
    borderWidth: responsiveHeight(0.15),
    ...PICKERBORDERRADIUS,
  },
  textInput: {
    fontSize: FONT_SIZE.small,
    color: Colors.darkText,
    flex: 1,
    overflow: 'hidden',
    fontFamily: Fonts?.bold,
    height: PICKER_STYLE.height,
    paddingVertical: 0,
    ...BORDERRADIUS,
  },
  disabled: {
    opacity: 0.3,
  },
});

export default VinNumber;
