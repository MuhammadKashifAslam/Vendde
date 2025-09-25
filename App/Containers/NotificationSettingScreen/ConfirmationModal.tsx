import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button} from '../../Components';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

export interface Props {
  closeModal?(): void;
  vehicleData?: string;
  title?: any;
  subTitle?: any;
  onPressYes?(): void;
}

const ConfirmationModal: React.FC<Props> = ({
  closeModal,
  vehicleData,
  title,
  subTitle,
  onPressYes,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.textStyle}>{title}</Text>
      <Text style={styles.cartextStyle}>{vehicleData}</Text>
      <Text style={styles.smalltextStyle}>{subTitle}</Text>
      <View style={styles?.mainView}>
        <Button
          onPress={onPressYes}
          title={'Yes'}
          style={styles.searchButton}
          titleStyle={styles.searchButtonTitle}
        />
        <Button
          onPress={closeModal}
          title={'NO'}
          style={[styles.noButton]}
          titleStyle={styles.searchButtonTitle}
        />
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors?.tabBarColor,
    width: responsiveWidth(90),
    ...BORDERRADIUS,
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingBottom: '5%',
    paddingTop: '10%',
  },
  mainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  searchButton: {
    width: responsiveHeight(19),
    backgroundColor: Colors?.primaryButton,
    borderRadius: 5,
    margin: '2%',
  },
  noButton: {
    width: responsiveHeight(19),
    borderWidth: responsiveHeight(0.25),
    borderColor: Colors?.primaryButton,
    backgroundColor: Colors.skeletonBackground,
    borderRadius: 5,
    margin: '2%',
  },
  searchButtonTitle: {
    color: 'white',
    fontFamily: Fonts.bold,
  },
  textStyle: {
    color: Colors.white,
    // backgroundColor: '#000',

    marginVertical: '2%',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
  },
  cartextStyle: {
    color: Colors.white,
    // backgroundColor: '#000',
    marginVertical: '2%',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2.5),
    // lineHeight: 25,
  },
  smalltextStyle: {
    color: '#DBDBDB',
    // backgroundColor: '#000',
    marginVertical: '2%',
    fontSize: responsiveFontSize(1.5),
    lineHeight: 25,
  },
  checkboxWrapper: {
    // backgroundColor: '#000',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: '12%',
  },
});

export default ConfirmationModal;
