import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CrossButton, Modal} from '../../../../Components';
import {
  ASYNC_VAR,
  FONT_SIZE,
  ICON_SIZE,
  IOS,
  UserRole,
} from '../../../../Constants';
import {FillFavorite, List, Switch} from '../../../../Images/SVGIcons/SvgIcons';
import {Fonts, Colors} from '../../../../Themes';
import {BORDERRADIUS} from '../../../../Themes/Helpers';
import {getFromAsyncStorage, saveInAsyncStorage} from '../../../../Utilities';

export interface Props {
  userRoleId: number;
}

const DoubleTapModal: React.FC<Props> = ({userRoleId}) => {
  const [helpModal, sethelpModal] = useState(false);
  const [addVehicle, setaddVehicle] = useState(true);
  const [Saved, setSaved] = useState(false);
  const tabInfo = async () => {
    const info: any = await getFromAsyncStorage(ASYNC_VAR.GARAGE_TAB_INFO);
    if (info.value) {
      sethelpModal(info?.value);
    } else {
      sethelpModal(true);
    }
  };
  useEffect(() => {
    tabInfo();
  }, []);
  const unSave = () => {
    setSaved((p) => !p);
    if (userRoleId === UserRole?.member) {
      setaddVehicle((p) => !p);
    } else {
      saveInAsyncStorage(ASYNC_VAR.GARAGE_TAB_INFO, false);
    }
  };
  const addvehicleModal = () => {
    saveInAsyncStorage(ASYNC_VAR.GARAGE_TAB_INFO, false);
    setaddVehicle((p) => !p);
  };
  return (
    <View>
      {helpModal === true && (
        <>
          <Modal visible={!Saved} closeModal={unSave}>
            <View style={styles.container}>
              <View style={styles.triangleWrapper}>
                <View
                  style={[
                    styles.dataWrapper,
                    userRoleId === UserRole?.venddor ||
                    userRoleId === UserRole?.venddealler
                      ? {paddingHorizontal: '45%'}
                      : {},
                  ]}>
                  <View style={styles.triangle} />
                </View>
                <View style={styles.ContentWrapper}>
                  <CrossButton
                    style={styles.crossButtonStyle}
                    onPress={unSave}
                    color={Colors.lightText}
                  />

                  <View style={styles.textWrapper}>
                    <Text style={styles.text}>
                      Double tap the icon to switch to list view.
                    </Text>
                  </View>

                  <View style={styles.iconContainer}>
                    <View style={styles.iconWrapper}>
                      <FillFavorite
                        width={ICON_SIZE.ml}
                        height={ICON_SIZE.ml}
                        color={Colors.white}
                      />
                    </View>
                    <View style={styles.iconWrapper}>
                      <Switch
                        width={ICON_SIZE.ml}
                        height={ICON_SIZE.ml}
                        color={Colors.white}
                      />
                    </View>

                    <View style={styles.iconWrapper}>
                      <List
                        width={ICON_SIZE.ml}
                        height={ICON_SIZE.ml}
                        color={Colors.white}
                      />
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </Modal>
          <Modal visible={!addVehicle} closeModal={addvehicleModal}>
            <View style={[styles.addVehiclecontainer]}>
              <View style={styles.triangleWrapper}>
                <View style={styles.addVehicleContentWrapper}>
                  <CrossButton
                    style={styles.crossButtonStyle}
                    onPress={addvehicleModal}
                    color={Colors.lightText}
                  />

                  <View style={styles.addVehiletextWrapper}>
                    <Text numberOfLines={3} style={styles.addVehicletext}>
                      Click the plus icon to add a vehicle and get a instant
                      valuation.
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.addVehicledataWrapper,
                    userRoleId === UserRole?.venddor ||
                    userRoleId === UserRole?.venddealler
                      ? {paddingHorizontal: '45%'}
                      : {},
                  ]}>
                  <View style={styles.newtriangle} />
                </View>
              </View>
            </View>
          </Modal>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(80),
    height: responsiveHeight(77),
    ...BORDERRADIUS,
    ...(IOS ? {paddingTop: responsiveHeight(3)} : null),
  },
  addVehiclecontainer: {
    width: responsiveWidth(97),
    height: responsiveHeight(70),
    ...BORDERRADIUS,
    ...(IOS ? {paddingTop: responsiveHeight(3)} : null),
    justifyContent: 'flex-end',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(70),
    marginVertical: responsiveFontSize(2),
    // backgroundColor: 'blue',
  },
  crossButtonStyle: {
    padding: 0,
    paddingBottom: 0,
    // backgroundColor: 'green',
  },
  iconWrapper: {marginHorizontal: responsiveFontSize(1.5)},
  text: {
    fontSize: FONT_SIZE.ls,
    fontFamily: Fonts.bold,
    color: 'white',
    // backgroundColor:'green'
  },
  addVehicletext: {
    fontSize: FONT_SIZE.large,
    // fontFamily: Fonts.bold,
    color: 'white',
    // lineHeight: responsiveHeight(2),
    width: responsiveWidth(60),
    // paddingHorizontal: responsiveFontSize(10),
    // backgroundColor: 'red',
  },
  textWrapper: {
    width: responsiveWidth(70),

    paddingHorizontal: responsiveFontSize(4.5),
    alignItems: 'center',
  },
  addVehiletextWrapper: {
    // marginHorizontal: responsiveFontSize(4.5),
    // padding: responsiveFontSize(2),
    // paddingTop: 0,
    // backgroundColor: 'pink',
    alignItems: 'center',
  },
  triangleWrapper: {
    alignItems: 'flex-end',
  },
  dataWrapper: {
    paddingHorizontal: responsiveFontSize(3),
    alignItems: 'flex-end',
  },
  addVehicledataWrapper: {
    paddingHorizontal: responsiveFontSize(3),
    alignItems: 'flex-end',
  },
  ContentWrapper: {
    backgroundColor: Colors.greyText,
    // backgroundColor: 'red',
    width: responsiveWidth(70),
    alignItems: 'flex-end',
    borderRadius: responsiveFontSize(2),
  },
  addVehicleContentWrapper: {
    backgroundColor: Colors.garageRow,
    width: responsiveWidth(65),
    alignItems: 'flex-end',
    borderRadius: responsiveFontSize(2),
    height: responsiveHeight(17),
  },
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: Colors.transparent,
    borderStyle: 'solid',
    borderLeftWidth: ICON_SIZE.s,
    borderRightWidth: ICON_SIZE.s,
    borderBottomWidth: ICON_SIZE.s,
    borderLeftColor: Colors.transparent,
    borderRightColor: Colors.transparent,
    borderBottomColor: Colors.greyText,
    transform: [{rotate: '360deg'}],
  },
  newtriangle: {
    width: 0,
    height: 0,
    backgroundColor: Colors.transparent,
    borderStyle: 'solid',
    borderLeftWidth: ICON_SIZE.s,
    borderRightWidth: ICON_SIZE.s,
    borderBottomWidth: ICON_SIZE.s,
    borderLeftColor: Colors.transparent,
    borderRightColor: Colors.transparent,
    borderBottomColor: Colors.loaderPrimary,
    transform: [{rotate: '180deg'}],
  },
});

export default DoubleTapModal;
