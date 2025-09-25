import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, CrossButton, InputField, MiddleText} from '../../Components';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

export interface Props {
  items: any;
  image: any;
  title: any;
  onPressForEdit(): void;
}

const EditModal = ({image, closeModal, onPressForEdit}) => {
  return (
    <View style={styles.container}>
      <View style={styles.MainViewForEditContainer}>
        <View style={{flexDirection: 'row'}}>
          <CrossButton color={Colors?.dimWhite} onPress={closeModal} />
          <MiddleText
            isBold
            size={1.2}
            text={'ALTERNATE ADDRESS'}
            left
            style={styles.MiddleTextStyle}
          />
        </View>
        <View style={styles.MainViewofDropOfCentre}>
          <View style={styles.ViewforTitleAndInputField}>
            <Text style={styles.StreetNameTextStyle}>Street Name</Text>
          </View>
          <View style={styles.inputFieldView}>
            <InputField
              placeholder={'88 Spadina Ave'}
              customInputStyle={styles.customInput}
              placeholderTextColor={Colors.white}
              containerStyle={styles.textInputView}
            />
          </View>
        </View>
        <View style={styles.MainViewofDropOfCentre}>
          <View style={styles.ViewforTitleAndInputField}>
            <Text style={styles.StreetNameTextStyle}>City</Text>
          </View>
          <View style={styles.inputFieldView}>
            <InputField
              placeholder={'Ottawa'}
              placeholderTextColor={Colors.white}
              containerStyle={styles.textInputView}
            />
          </View>
        </View>
        <View style={styles.MainViewofDropOfCentre}>
          <View style={styles.ViewforTitleAndInputField}>
            <Text style={styles.StreetNameTextStyle}>Province</Text>
          </View>
          <View style={styles.inputFieldView}>
            <InputField
              placeholder={'Ontario'}
              placeholderTextColor={Colors.white}
              containerStyle={styles.textInputView}
            />
          </View>
        </View>
        <View style={styles.MainViewofDropOfCentre}>
          <View style={styles.ViewforTitleAndInputField}>
            <Text style={styles.StreetNameTextStyle}>Postal Code</Text>
          </View>
          <View style={styles.inputFieldView}>
            <InputField
              placeholder={'K1Y2C1'}
              placeholderTextColor={Colors.white}
              containerStyle={styles.textInputView}
            />
          </View>
        </View>
        <View style={styles.SaveButtonView}>
          <Button
            titleStyle={styles.buttonTitleForEdit}
            style={[styles.buttonForEdit]}
            title={'Save & Continue'}
            onPress={onPressForEdit}
          />
        </View>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(95),
    backgroundColor: Colors?.darkBlack,
    ...BORDERRADIUS,
  },
  MainViewForEditContainer: {
    backgroundColor: Colors?.skeletonBackground,
    borderColor: Colors?.primaryBorderColor,
    borderRadius: 5,
    padding: responsiveWidth(2),
    bottom: 15,
  },
  textInputView: {
    backgroundColor: Colors?.optionsView,
    borderWidth: 1,
    borderColor: Colors?.primaryBorderColor,
    borderRadius: 5,
    justifyContent: 'center',
    margin: '2%',
    textAlign: 'center',
  },
  MiddleTextStyle: {
    marginTop: '15%',
    paddingHorizontal: responsiveWidth(6),
  },
  MainViewofDropOfCentre: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  ViewforTitleAndInputField: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginLeft: 10,
  },
  buttonTitle: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2.5),
    color: Colors.white,
  },
  buttonTitleForEdit: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
    color: Colors.white,
  },
  SaveButtonView: {
    flex: 1,
  },
  StreetNameTextStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
  },
  inputFieldView: {
    flex: 2,
    justifyContent: 'center',
    alignContent: 'center',
  },
  customInput: {
    justifyContent: 'center',
  },
  buttonForEdit: {
    width: '75%',
    backgroundColor: Colors?.primaryButtonDark,
    borderColor: Colors?.greyText,
    alignSelf: 'center',
    ...BORDERRADIUS,
    height: responsiveHeight(8),
    marginVertical: responsiveHeight(0.1),
    marginTop: '10%',
    flex: 0,
    bottom: 10,
    ...BORDERRADIUS,
  },
});

export default EditModal;
