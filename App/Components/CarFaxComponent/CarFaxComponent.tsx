import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {Switch, TouchableOpacity} from 'react-native-gesture-handler';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {SvgUri} from 'react-native-svg';
import {useDispatch, useSelector} from 'react-redux';
import {CarfaxReportModal, GradientButton} from '..';
import {FONT_SIZE} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {
  allowedModulesDisabled,
  allowedModulesOnPress,
  allowedModulesStyle,
  allowedModulesTitle,
} from '../../Constants/UserManagement';
// eslint-disable-next-line
import {IState} from '../../Models';
// eslint-disable-next-line
import {NotificationHeading} from '../../Components';
import {IvehicleData} from '../../Models/IvehicleData';
import {Colors} from '../../Themes';
import {PICKERBORDERRADIUS} from '../../Themes/Helpers';

export interface Props {
  type?: string;
  vin: string;
  attachCarfaxReportToValuation?(value): void;
  vehicle?: IvehicleData;
}

const CarFaxComponent: React.FC<Props> = ({
  type = 'carfax',
  vin,
  vehicle,
  attachCarfaxReportToValuation,
}) => {
  const carFaxList = useSelector(
    (state: IState) => state?.vehicle?.getCarFax?.data
  );
  const carFaxReport = useSelector(
    (state: IState) => state?.vehicle?.getCarFaxReport
  );
  const userManagement = useSelector(
    (state: IState) => state?.user?.userManagement
  );
  const dispatch = useDispatch();
  const [isCarFaxReportAttached, setisCarFaxReportAttached] = useState(
    vehicle?.isAttachCarFaxReport
  );
  const [reportModal, setReportModal] = useState(false);
  useEffect(() => {
    ////TODO
    if (type !== 'report') {
      let payload = {
        companyId: '11111',
        language: 'en',
        vin: vin,
      };
      dispatch(VehicleActions.getCarFaxRequest(payload));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const onPressCheck = () => {
    dispatch(VehicleActions.getCarFaxReportRequest(vin, setReportModal));
  };
  const attachCarfaxReport = () => {
    setisCarFaxReportAttached(!isCarFaxReportAttached);
    attachCarfaxReportToValuation?.(!isCarFaxReportAttached);
  };

  const onCarFaxPressed = () => {
    const onPress = () => {
      onPressCheck();
    };
    allowedModulesOnPress(userManagement?.isCarFaxReportEnabled, onPress);
  };
  return (
    <View style={styles.stickerContainer}>
      {type !== 'report' ? (
        <View style={styles.rowContainer}>
          {carFaxList
            ? carFaxList?.map((item) => (
                <TouchableOpacity onPress={onCarFaxPressed} style={styles.row}>
                  <SvgUri
                    width={responsiveWidth(23)}
                    height={responsiveHeight(10)}
                    uri={item.BadgeImageUrl}
                  />
                </TouchableOpacity>
              ))
            : null}
        </View>
      ) : (
        <>
          <NotificationHeading
            containerStyle={{paddingTop: responsiveHeight(0)}}
            title="Attach CarFax Report to valuation"
            // type="Sub_Header"
            textTransform={'none'}
            rightComponent={
              <Switch
                trackColor={{
                  false: Colors.switch_track_false,
                  true: Colors.stickerGreen,
                }}
                style={{transform: [{scaleX: 1.1}, {scaleY: 1.1}]}}
                thumbColor={Colors.switch_thumnail}
                ios_backgroundColor={Colors.ios_switchBackground}
                onValueChange={attachCarfaxReport}
                value={isCarFaxReportAttached || carFaxReport?.data?.reportUrl}
              />
            }
          />

          {isCarFaxReportAttached || carFaxReport?.data?.reportUrl ? (
            <GradientButton
              disabled={allowedModulesDisabled(
                userManagement?.isCarFaxReportEnabled,
                false
              )}
              title={allowedModulesTitle(
                userManagement?.isCarFaxReportEnabled,
                'View report'
              )}
              style={allowedModulesStyle(
                userManagement?.isCarFaxReportEnabled,
                styles.viewReportButton
              )}
              onPress={onCarFaxPressed}
              titleStyle={styles.viewReportButtonTitle}
            />
          ) : null}
        </>
      )}
      <CarfaxReportModal
        setReportModal={setReportModal}
        reportModal={reportModal}
      />
    </View>
  );
};
// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'grey',
  },
  row: {
    marginLeft: responsiveWidth(1),
  },
  loader: {
    flex: 0.45,
    height: responsiveHeight(4),
  },
  stickerContainer: {
    flex: 1,
    marginVertical: responsiveHeight(1),
    marginBottom: responsiveHeight(3),
  },
  rowContainer: {
    flexDirection: 'row',
  },
  viewReportButton: {
    backgroundColor: Colors.primaryButton,
    marginTop: responsiveHeight(1.5),
    ...PICKERBORDERRADIUS,
    width: '100%',
    height: responsiveHeight(5.5),
  },
  viewReportButtonTitle: {
    fontSize: FONT_SIZE.small,
    marginHorizontal: responsiveWidth(3),
  },
});

export default CarFaxComponent;
