import React from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, CheckBox, GradientButton} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {CrackedFavorite} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
const Modal = ({
  closeModal,
  data,
  OkPressed,
  type,
  checkBoxPresser,
  checkBoxValue,
  loading,
  refRBSheet,
  sheetHeight,
  openSheet,
  onOpenClose,
  title,
}: any) => {
  return openSheet ? (
    <RBSheet
      onClose={() => {
        onOpenClose;
      }}
      onOpen={() => {
        onOpenClose;
      }}
      height={responsiveHeight(sheetHeight)}
      ref={refRBSheet}
      closeOnDragDown={true}
      closeOnPressBack={true}
      closeOnPressMask={true}
      customStyles={{
        wrapper: styles.rbsheetwrapper,
        draggableIcon: styles.rbsheetdraggableIcon,
        container: styles.rbsheetcontainer,
      }}>
      <View style={styles.container}>
        <View style={styles.modalContentContainer}>
          {/* <View style={styles.paddingbottom}>
            {loading ? (
              <ActivityIndicator
                style={styles.activityIndicator}
                size={responsiveFontSize(5)}
                color={Colors.favorite}
              />
            ) : (
              <CrackedFavorite
                width={responsiveFontSize(5)}
                height={responsiveFontSize(5)}
                color={Colors.favorite}
              />
            )}
          </View> */}
          {title && (
            <View style={styles.paddingbottom}>
              <Text style={styles.titleText}>{title}</Text>
            </View>
          )}

          <View style={styles.paddingbottom}>
            <Text style={styles.messageText}>{data}</Text>
          </View>
        </View>
        <View style={styles.mainViewOfCloseButton}>
          <GradientButton
            style={styles.button}
            title={'YES'}
            onPress={OkPressed}
            titleStyle={styles.buttonTitle}
          />
          {/* <Button
            style={styles.button}
            title={'YES'}
            onPress={OkPressed}
            titleStyle={styles.buttonTitle}
          /> */}
          <GradientButton
            color={Colors.primaryGradientUnselected}
            style={
              type === 'Remove Vehicle'
                ? [styles.button, {backgroundColor: Colors.primaryBorderColor}]
                : styles.button
            }
            onPress={closeModal}
            title={'No'}
            //type === 'Remove Vehicle' ? 'No' : 'Cancel'}
            titleStyle={styles.buttonTitle}
          />
          {/* <Button
            style={styles.button}
            title={'YES'}
            onPress={OkPressed}
            titleStyle={styles.buttonTitle}
          /> */}

          {/* {type === 'Remove Vehicle' && (
            <View style={styles.checkboxWrapper}>
              <Text style={styles.textStyle}>
                Do not show this message again
              </Text>
              <CheckBox
                disabled={true}
                checked={checkBoxValue}
                boxdesign={'new'}
                onPress={checkBoxPresser}
                checkboxStyle={styles.checkboxDesign}
              />
            </View>
          )} */}
        </View>
      </View>
    </RBSheet>
  ) : null;
};

const styles = StyleSheet.create({
  titleText: {
    fontFamily: Fonts.bold,
    color: Colors.white,
    fontSize: FONT_SIZE.x1Large,
    paddingLeft: responsiveFontSize(1),
  },
  messageText: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.8),
    paddingLeft: responsiveFontSize(1),
    // textAlign: 'center',
  },
  rbsheetdraggableIcon: {
    backgroundColor: Colors.grey,
    width: responsiveFontSize(15),
  },
  rbsheetcontainer: {
    backgroundColor: Colors.garageRow,
    padding: 10,
    // alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
  },
  rbsheetwrapper: {},
  buttonText: {
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1),
  },
  modalContentContainer: {
    // alignItems: 'center',
    paddingBottom: '5%',
  },
  paddingbottom: {paddingBottom: '5%'},
  textStyle: {
    color: Colors.lightText,
    marginVertical: '2%',
    marginHorizontal: '9%',
    // fontSize: 14,
    fontSize: FONT_SIZE.small,
    lineHeight: 25,
  },
  button: {
    backgroundColor: Colors.garageRow,
    width: '49%',
    height: '100%',
    color: Colors.white,
  },
  cancelButton: {
    backgroundColor: Colors.garageRow,
    width: responsiveWidth(80 / 2),
    height: responsiveFontSize(7),
    color: Colors.white,
    marginHorizontal: '2%',
    borderRadius: responsiveFontSize(1),
  },
  mainViewOfCloseButton: {
    // alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: responsiveFontSize(7),
  },
  buttonTitle: {
    textTransform: 'uppercase',
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.5),
  },
  container: {
    flex: 1,
    backgroundColor: Colors.garageRow,
  },
  checkboxWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: '12%',
  },
  checkboxDesign: {borderColor: Colors.dimWhite},
  activityIndicator: {width: '10%', marginLeft: '-3%'},
});
export default Modal;
