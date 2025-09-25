import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, CheckBox} from '../../Components';
import {Fonts, Colors} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
export interface Props {
  closeModal(): void;
  title: any;
  subTitle: any;
  isChecked: any;
  onPressYes(): void;
  onCheckBoxPressed(): void;
}

const SkipStepConfirmationModal: React.FC<Props> = ({
  closeModal,
  title,
  isChecked,
  onPressYes,
  onCheckBoxPressed,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.textStyle}>{title}</Text>
      <View style={styles?.secondView}>
        <Button
          onPress={onPressYes}
          title={'Yes'}
          style={styles.searchButton}
          titleStyle={styles.searchButtonTitle}
        />
        <Button
          onPress={closeModal}
          title={'NO'}
          style={[styles.searchButtonForNo]}
          titleStyle={styles.searchButtonTitle}
        />
        <View style={{flex: 0.4}}>
          <CheckBox
            style={styles.checkBox}
            checked={isChecked}
            onPress={onCheckBoxPressed}
            boxdesign={'new'}
            checkboxStyle={styles.checkBoxStyle}
            labelStyle={styles.labelStyle}
            title={'Do not show this message again'}
          />
        </View>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors?.skeletonBackground,
    width: responsiveWidth(90),
    ...BORDERRADIUS,
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingTop: '10%',
  },
  secondView: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '5%',
  },

  searchButton: {
    width: responsiveHeight(30),
    backgroundColor: Colors?.primaryButton,
    borderRadius: 5,
  },
  labelStyle: {
    fontSize: responsiveFontSize(1.2),
    marginTop: responsiveHeight(1),
    paddingLeft: 0,
  },
  checkBox: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'flex-end',

    fontFamily: Fonts.bold,
  },
  checkBoxStyle: {
    marginLeft: responsiveWidth(6),
    borderColor: Colors?.dimWhite,
    backgroundColor: Colors?.skeletonBackground,
  },
  searchButtonForNo: {
    width: responsiveHeight(30),
    backgroundColor: Colors?.primaryButton,
    borderRadius: 5,
  },
  searchButtonTitle: {
    color: 'white',
    fontFamily: Fonts.bold,
  },
  textStyle: {
    color: Colors.white,
    // backgroundColor: '#000',
    textAlign: 'center',
    marginVertical: '2%',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.7),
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

export default SkipStepConfirmationModal;
