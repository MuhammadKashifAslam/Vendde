import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, CheckBox} from '../../../../Components';
import {CrackedFavorite} from '../../../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../../../Themes';
import {BORDERRADIUS} from '../../../../Themes/Helpers';

export interface Props {
  closeModal?(): void;
  onPressYes?(): void;
  type?: any;
}

const ConfirmationModal: React.FC<Props> = ({closeModal, onPressYes, type}) => {
  return (
    <View style={styles.container}>
      <CrackedFavorite
        width={responsiveFontSize(5)}
        height={responsiveFontSize(5)}
        color={Colors.favorite}
      />
      <Text style={styles.textStyle}>
        Are you sure you want to{' '}
        {type === 'removeVehicle' ? 'remove' : 'unsave'} this vehicle?
      </Text>
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <Button
          onPress={onPressYes}
          title={'Yes'}
          style={styles.searchButton}
          titleStyle={styles.searchButtonTitle}
        />
        <Button
          onPress={closeModal}
          title={'NO'}
          style={[styles.searchButton]}
          titleStyle={styles.searchButtonTitle}
        />
      </View>
      {/* <View style={styles.checkboxWrapper}>
        <Text style={[styles.textStyle, {marginHorizontal: '9%'}]}>
          Do not show this message again
        </Text>
        <CheckBox checked={false} />
      </View> */}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.tabBarColor,
    width: responsiveWidth(90),
    ...BORDERRADIUS,
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingBottom: '5%',
    paddingTop: '10%',
  },

  searchButton: {
    width: responsiveHeight(20),
    backgroundColor: Colors.primaryButton,
    borderRadius: 5,
    margin: '2%',
  },
  searchButtonTitle: {
    color: 'white',
    fontFamily: Fonts.bold,
  },
  textStyle: {
    color: Colors.white,
    marginVertical: '2%',
    fontSize: 14,
    lineHeight: 25,
  },
  checkboxWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: '12%',
  },
});

export default ConfirmationModal;
