import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {Button, CarfaxReportModal} from '..';
import {Assurances_Type, FONT_SIZE} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {
  allowedModulesOnPress,
  allowedModulesTitle,
} from '../../Constants/UserManagement';
import {CarfaxIcon, Shield, Tick_goldbg} from '../../Images/SVGIcons/SvgIcons';
import {IUserManagement} from '../../Models/ReduxModels/User_types';
import {Colors, Fonts} from '../../Themes';
import {CARDBORDERRADIUS} from '../../Themes/Helpers';
import {getAssuranceList} from '../../Utilities';
import AssurancesRBSheet from './AssuranceRBsheet/AssuranceRBsheet';
export interface Props {
  vin: any;
  isCarFax?: boolean;
  isVerified?: boolean;
  listedByName: string;
  children: any;
  tenDaysTestDrive: any;
  NintyDaysWarranty: any;
  userManagement: IUserManagement;
}

const VenddeAssurances: React.FC<Props> = ({
  vin,
  isCarFax,
  isVerified,
  listedByName,
  userManagement,
}) => {
  const [reportModal, setReportModal] = useState(false);

  const dispatch = useDispatch();

  //TODO:

  const [selectedData, setselectedData] = useState('');

  let listedBy = listedByName ? listedByName : 'Venddor';

  const rbSheet = useRef(null);
  const [List, setList] = useState([]);
  const onPressViewCarfax = () => {
    dispatch(VehicleActions.getCarFaxReportRequest(vin, setReportModal));
  };

  const onVerifiedPress = () => {
    let options = {
      type: Assurances_Type?.venddeVerified,
    };

    setselectedData(getAssuranceList(options));
    rbSheet.current.open();
  };

  const onPressVenddeCertified = () => {
    let options = {
      type: Assurances_Type?.venddeCertified,
    };

    setselectedData(getAssuranceList(options));
    rbSheet.current.open();
  };

  onPressVenddeCertified;
  const buttonList = () => {
    return List.map(
      (item) =>
        (item.isCarFax || item?.isVerified) && (
          <Button
            disabled={item?.disabled}
            onPress={item?.onPress}
            iconStyle={styles.iconStyle}
            Icon={item?.icon}
            titleStyle={[styles.buttonTitle, {color: item?.color}]}
            iconSize={responsiveFontSize(item?.iconSize)}
            style={[styles.buttonForDigiSign, {borderColor: item?.color}]}
            title={item?.title}
            color={Colors.skeletonHighlight}
          />
        )
    );
  };

  const onItemPressed = (item) => {
    setselectedData(item);
    rbSheet.current.open();
  };

  useEffect(() => {
    let newList = [
      {
        id: 1,
        title: 'This vehicle is Vendde Certified',
        icon: Shield,
        color: Colors.essential,
        iconSize: 4,
        isCarFax: true,
        isVerified: true,
        onPress: onPressVenddeCertified,
      },
      {
        id: 2,
        title: allowedModulesTitle(
          userManagement?.isCarFaxReportEnabled,
          'View the Vehicle History Report'
        ),
        disabled: !userManagement?.isCarFaxReportEnabled,
        icon: CarfaxIcon,
        color: Colors.lightGrey,
        iconSize: 10,
        isCarFax: isCarFax,
        isVerified: true,
        onPress: allowedModulesOnPress(
          userManagement?.isCarFaxReportEnabled,
          () => onPressViewCarfax
        ),
      },
    ];

    if (isVerified) {
      newList?.splice(0, 0, {
        id: 0,
        title: 'This vehicle was Vendde Verified by ' + listedBy + ' ',
        icon: Tick_goldbg,
        color: Colors.lightYellow,
        iconSize: 3,
        isCarFax: true,
        isVerified: isVerified,
        onPress: onVerifiedPress,
      });
    }
    setList(newList);
  }, []);

  return (
    <View style={[styles.container, styles.forTestinghOnly]}>
      <Text style={styles.title}>Assurances</Text>
      <View style={styles.buttonContainer}>{buttonList()}</View>
      <CarfaxReportModal
        setReportModal={setReportModal}
        reportModal={reportModal}
      />

      {/* <VenddeAssurancesList onItemPressed={onItemPressed} /> */}

      <AssurancesRBSheet ref={rbSheet} data={selectedData} />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  forTestinghOnly: {
    paddingTop: responsiveHeight(5),
  },

  container: {
    flex: 1,
    backgroundColor: 'rgb(60,58,63)',
    alignSelf: 'center',
    marginTop: responsiveHeight(3),
    alignItems: 'center',
    width: responsiveWidth(95),
    ...CARDBORDERRADIUS,
  },
  buttonForDigiSign: {
    borderWidth: 0.5,
    justifyContent: 'space-between',
    width: responsiveWidth(90),
    alignSelf: 'center',
    paddingHorizontal: responsiveFontSize(2),
    marginVertical: responsiveFontSize(0.5),
    height: responsiveHeight(6),
  },
  title: {
    color: Colors.white,
    fontSize: FONT_SIZE.x2Large,
    alignSelf: 'center',
    paddingVertical: responsiveHeight(5),
    fontFamily: Fonts.bold,
  },
  buttonContainer: {marginBottom: responsiveFontSize(2)},
  buttonTitle: {
    flex: 1,
    fontSize: FONT_SIZE.extraSmall,
  },
  iconStyle: {
    flex: 0.2,
    justifyContent: 'flex-start',
  },
});

export default VenddeAssurances;
