import {cloneDeep} from '../../../Utilities';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Listing} from '../';
import {
  allowedModulesDisabled,
  allowedModulesOnPress,
  allowedModulesTitle,
} from '../../../Constants/UserManagement';
import {
  CarfaxReportModal,
  GarageVehicleChanger,
  IntrestedMemberList,
  Loader,
  MyCarAdditionalInfo,
  ShowFeatures,
  Vehicle_Spec_History_Payment,
} from '../../../Components';
import MyCarsButtonsRow from '../../../Components/MyCarsButtonsRow/MyCarsButtonsRow';
import {
  currentDate,
  Flow_Type,
  FONT_SIZE,
  PipeLineType,
} from '../../../Constants';
import {CategoryActions, VehicleActions} from '../../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors, Fonts} from '../../../Themes';
import {catchError} from '../../../Utilities';
export const ListedVehiclesDetail = ({
  item,
  index,
  internet,
  ListPayload,
  navigation,
}) => {
  const dispatch = useDispatch();

  const [currentItem, setcurrentItem] = useState(item);
  const [buttonList, setbuttonList] = useState([]);
  const [reportModal, setReportModal] = useState(false);
  const addGaragePayment = useSelector(
    (state: IState) => state?.vehicle?.addGaragePayment
  );
  const userManagement = useSelector(
    (state: IState) => state?.user?.userManagement
  );
  const listedVehiclesList = useSelector(
    (state: IState) => state?.category?.listedVehiclesList
  );

  const scrollRef = useRef<ScrollView>(null);

  const [listedDaysAgo, setlistedDaysAgo] = useState(0);
  const [listedDaysleft, setlistedDaysleft] = useState(0);

  const scrollToTop = () => {
    scrollRef.current.scrollTo({y: responsiveHeight(0), animated: true});
  };
  const checkInspectionReport = () => {
    dispatch(VehicleActions.addVehicleFromRequest(''));
    dispatch(VehicleActions.addVehicleField(currentItem, true));
    navigation.navigate(ROUTE.VehicleModal, {
      screen: ROUTE.AddVehicleStep5DamageDeclaration,
      params: {
        readOnly: true,
        garageId: currentItem?.garageId,
        flowType: Flow_Type.imperfections,
      },
    });
  };
  const getCurrentIndex = useCallback(
    (index) => {
      setcurrentItem(listedVehiclesList?.data[index]);

      if (index === listedVehiclesList?.data?.length - 2) {
        if (internet) {
          let payload = cloneDeep(ListPayload);
          payload.pageNumber = payload.pageNumber + 1;

          dispatch(CategoryActions.listedVehiclesListRequest(payload, true));
        } else {
          catchError(EMPTY_List_MESSAGE.NO_INTERNET_ACCESS.heading);
        }
      }
    },
    [listedVehiclesList?.data]
  );

  useEffect(() => {
    setcurrentItem(item);
  }, [item]);
  const onPressViewCarfax = () => {
    dispatch(
      VehicleActions.getCarFaxReportRequest(currentItem?.vin, setReportModal)
    );
  };
  useEffect(() => {
    let list = [
      {
        id: 0,
        title: allowedModulesTitle(
          userManagement?.isCarFaxReportEnabled,
          'VIEW CARFAX'
        ),
        onPress: allowedModulesOnPress(
          userManagement?.isCarFaxReportEnabled,
          () => onPressViewCarfax
        ),

        disable: allowedModulesDisabled(
          userManagement?.isCarFaxReportEnabled,
          false
        ),
        selected: false,
      },
      {
        id: 1,
        title: 'INSPECTION REPORT',
        onPress: checkInspectionReport,
        disable: false,
        selected: false,
      },
    ];
    setbuttonList(list);
    let date1 = currentDate(currentItem?.listingDate);
    let date2 = currentDate();
    setlistedDaysAgo(date2.diff(date1, 'days'));

    setlistedDaysleft(30 - listedDaysAgo);
  }, [currentItem]);
  return (
    <ScrollView
      ref={scrollRef}
      contentContainerStyle={styles.contentContainerStyle}
      stickyHeaderIndices={[1]}
      bounces={false}
      disableScrollViewPanResponder={true}>
      <Loader loading={addGaragePayment?.loading} />

      <GarageVehicleChanger
        index={index}
        LoadingValue={listedVehiclesList?.loading}
        price
        list={listedVehiclesList?.data}
        internet={internet}
        listPayload={ListPayload}
        getCurrentIndex={getCurrentIndex}
      />

      <Listing item={currentItem} type={PipeLineType.Garage} />
      <Vehicle_Spec_History_Payment item={currentItem} Tabs={2} />
      <MyCarsButtonsRow data={buttonList} type={'vertical'} newDesign={true} />
      <MyCarAdditionalInfo
        Type={'ListedVehicle'}
        vehicle={currentItem}
        listingDate={currentItem?.listingDate}
      />
      <>
        {currentItem && (
          <IntrestedMemberList
            vehicle={currentItem}
            style={[styles.optionsRow, styles.alignLeft]}
            usedIn={ROUTE.MyListedVehicles}
          />
        )}
        <ShowFeatures
          titleSize={2.75}
          vehicle={currentItem}
          containerStyle={styles.containerStyle}
          withVehicleStory={true}
        />
      </>
      <CarfaxReportModal
        setReportModal={setReportModal}
        reportModal={reportModal}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingBottom: responsiveHeight(10),
    backgroundColor: Colors.blackLight,
  },
  containerStyle: {padding: '5%'},
  changerContainer: {backgroundColor: Colors.blackLight},

  textTransform: {textTransform: 'uppercase'},
  bioContainer: {padding: responsiveFontSize(2)},
  bioHeading: {
    color: Colors.white,
    fontSize: FONT_SIZE.x4Large,
    fontFamily: Fonts.bold,
    paddingBottom: responsiveHeight(1),
  },
  bioDescription: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    lineHeight: responsiveHeight(2.5),
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: '2%',
    marginVertical: '5%',
    paddingLeft: '5%',
  },

  alignLeft: {
    justifyContent: 'flex-start',
    marginBottom: responsiveHeight(5),
  },
});
