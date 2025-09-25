import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {TickWhite} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

export interface Props {
  item: any;
  onPress(item: any): void;
  selectedItem: any;
  onEditpress(item: any): void;
  from: any;
}

const AddressComponent: React.FC<Props> = ({
  item,
  onPress,
  selectedItem,
  onEditpress,
  from,
}) => {
  const onColorPress = () => {
    onPress(item);
  };
  const onEditPress = () => {
    onEditpress(item);
  };

  // //from ? ' '
  return (
    <TouchableOpacity
      onPress={onColorPress}
      style={[styles.contentView, item?.checked && styles.colorChecked]}>
      {/* <TouchableOpacity
        onPress={onColorPress}
        style={[item?.checked === true ? styles.colorChecked : styles.button]}>
        {item?.checked ? (
          <TickWhite
            width={responsiveWidth(4.5)}
            height={responsiveHeight(3)}
          />
        ) : null}
      </TouchableOpacity> */}

      <View style={styles.ViewforAddress}>
        <Text style={styles.title}>{item?.title ? item?.title : 'N/A'}</Text>
        <Text style={styles.name}>{item?.street ? item?.street : 'N/A'}</Text>
        <Text style={styles.details}>
          {item?.city && item?.province
            ? item?.city + ' ' + item?.province
            : 'N/A'}
        </Text>
        <View style={styles.ViewForAdressAndTitle}>
          <Text style={styles.details}>
            {item?.postalCode ? item?.postalCode : 'N/A'}
          </Text>
          {item?.id ? (
            <TouchableOpacity
              disabled={item?.id === 1}
              onPress={onEditPress}
              style={styles?.editView}>
              <Text style={styles.EditTextstyle}>
                {[from === 'pipeLine' || item?.id === 1 ? '' : 'EDIT']}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  colorChecked: {
    borderColor: Colors.primaryButton,
    borderWidth: responsiveFontSize(0.2),
  },
  contentView: {
    flexDirection: 'row',
    margin: responsiveHeight(1),
    width: responsiveWidth(92),
    alignSelf: 'center',
    ...BORDERRADIUSNew,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },

  name: {
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE?.medium,
    width: responsiveWidth(50),
  },
  title: {
    color: Colors.white,

    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2.5),
    flexWrap: 'wrap',
    textTransform: 'capitalize',
    paddingVertical: responsiveHeight(1),
  },
  details: {
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE?.medium,
    width: responsiveWidth(50),
    marginTop: responsiveHeight(0.3),
  },
  button: {
    margin: 5,
    width: responsiveHeight(5),
    marginTop: '3%',
    height: responsiveHeight(5),
    borderWidth: 2,
    borderColor: Colors.optionsView,
    borderRadius: responsiveHeight(5) / 2,
  },
  ViewforAddress: {
    flex: 2,
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(4),
  },
  ViewForAdressAndTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  EditTextstyle: {
    color: Colors.white,
    borderColor: Colors.lightGrey,
    fontSize: FONT_SIZE.small,
    textTransform: 'capitalize',
    textAlign: 'right',
    marginTop: responsiveHeight(1),
    fontFamily: Fonts.regular,
    borderBottomWidth: 1,
  },
  editView: {},
});

export default AddressComponent;
