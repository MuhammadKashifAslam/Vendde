import {useIsFocused} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {DamageSides, MiddleText, Modal} from '../../Components';
import DamageList from '../../Components/DamageList/DamageList';
import {FONT_SIZE, ICON_SIZE, UserRole} from '../../Constants';
import {
  ProtectionPlanActions,
  VehicleActions,
} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import DamageDetails from './damageDetails';
import DamageType from './DamageType';
import {CARDBORDERRADIUS} from '../../Themes/Helpers';

export interface Props {
  checkListType?: any;
  type?: 'ShowFullDetails' | 'OnlySpots';
  isReadOnly?: boolean;
  navigation?: any;
  flowType?: any;
  vehicle_Data?: any;
  fixable?: boolean;
  isMarketPlace?: boolean;
  showNavigation?: boolean;
}

const DamageDeclaration: React.FC<Props> = ({
  checkListType,
  navigation,
  isReadOnly,
  type,
  flowType,
  vehicle_Data,
  fixable,
  isMarketPlace,
  showNavigation,
}) => {
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const [modalVisible, setmodalVisible] = useState(false);
  const damageItemSingle = useRef(null);
  const [selectedDamageList, setselectedDamageList] = useState([]);
  const user = useSelector((state: IState) => state?.user?.user);

  const [damageListModalVisible, setdamageListModalVisible] = useState(false);
  const [damageDetailsModalVisible, setdamageDetailsModalVisible] =
    useState(false);

  const tappedCoordinate: any = useRef({});

  const getDamageDeclarationByGarageId = useSelector(
    (state: IState) => state?.vehicle?.getDamageDeclarationByGarageId
  );

  const fixedDeclarationList = useSelector(
    (state: IState) => state.plans.fixedDeclarationList
  );

  const savedDamagedGarageId = useSelector(
    (state: IState) => state.plans.savedDamagedGarageId
  );

  const removeDamagePoint = useSelector(
    (state: IState) => state?.vehicle?.removeDamagePoint
  );

  const [snapPoints, setsnapPoints] = useState([]);

  const onPointPressed = (coordinates, side) => {
    tappedCoordinate.current = {
      x: coordinates?.realX,
      y: coordinates?.realY,
      side: side,
    };

    dispatch(VehicleActions.getDamageListRequest());
    openDamageListModal();
  };

  const closeModal = (isPointSaved = false) => {
    if (isPointSaved === true) {
    } else {
      setsnapPoints([...snapPoints]);
    }

    setmodalVisible(false);
    setdamageListModalVisible(false);
    setdamageDetailsModalVisible(false);
  };

  const closeDamageDetails = () => {
    if (
      damageItemSingle?.current?.updatedDate ||
      damageItemSingle?.current?.createdDate
    ) {
      setmodalVisible(false);
      setdamageListModalVisible(false);
      setdamageDetailsModalVisible(false);
      return;
    }

    setdamageListModalVisible(true);
    setdamageDetailsModalVisible(false);
  };

  const openDamageListModal = () => {
    setmodalVisible(true);
    setdamageListModalVisible(true);
    setdamageDetailsModalVisible(false);
  };
  const openDamageDetailsModal = () => {
    setdamageDetailsModalVisible(true);
    setdamageListModalVisible(false);
  };

  const onDamageItemPressed = (damageItem) => {
    openDamageDetailsModal();
    damageItemSingle.current = damageItem;
  };

  const onDonePressed = (item) => {
    setselectedDamageList([...selectedDamageList, item]);

    if (!(item.x_Coordinates || item.y_Coordinates)) {
      item.x_Coordinates = tappedCoordinate.current.x;
      item.y_Coordinates = tappedCoordinate.current.y;
      item.garageSideId = tappedCoordinate.current.side;
    } else {
      setselectedDamageList([...selectedDamageList]);
    }

    dispatch(VehicleActions.saveDamageDeclarationRequest(item, getData));

    /*
            "damageDeclarationTypeId": 18,
            "description": "Testing",
            "garageId": 2577,
            "garageSideId": 3,
            "imageUrl": "https://venddeappbucket.s3.amazonaws.com/2587930C9F3D4C53A76C67DB2C7719BF.jpg",
            "name": "Curb Rash",
            "abbreviation": "PT",
            "garageDamageDeclaration": null
    
        */
    // let d = {
    //   id: 257,
    //   garageId: 2577,
    //   damageDeclarationTypeId: 13,
    //   description: 'Asdf',
    //   imageUrl:
    //     'https://venddeappbucket.s3.amazonaws.com/2AA953F71C4E4F62AE2FA8B4F39B72A5.jpg',
    //   garageSideId: '3',
    //   x_Coordinates: null,
    //   y_Coordinates: null,
    //   garage: null,
    //   damageDeclarationTypes: {
    //     id: 13,
    //     name: 'Paint Chip',
    //     abbreviation: 'PC',
    //     garageDamageDeclaration: null,
    //   },
    //   name: 'Paint Chip',
    //   abbreviation: 'PC',
    //   isDeleted: false,
    //   createdBy: null,
    //   updatedBy: 88,
    //   createdDate: '0001-01-01T00:00:00',
    //   updatedDate: '2022-01-03T11:34:17.4913815',
    // };
  };

  const onDamagePointPressed = (pressedItem) => {
    damageItemSingle.current = pressedItem;
    setmodalVisible(true);
    openDamageDetailsModal();
  };

  const onRemoveItem = (damageItem) => {
    let payload = {
      id: damageItem?.id,
      garageId: damageItem?.garageId,
    };
    dispatch(VehicleActions.removeDamagePointRequest(payload));
  };

  useEffect(() => {
    // if (!flowType) {
    //   return;
    // }
    // setselectedDamageList(getDamageDeclarationByGarageId?.data);

    let newItem: any = {};

    let coordinates = [];

    let isFixable = vehicle_Data?.garageId === savedDamagedGarageId && fixable;

    if (!isFixable) {
      dispatch(ProtectionPlanActions.clearFixedDamagedData());
    }

    getDamageDeclarationByGarageId?.data &&
      getDamageDeclarationByGarageId?.data.map((item, index) => {
        newItem = {};
        newItem = {
          x: item.x_Coordinates,
          y: item.y_Coordinates,
          side: item?.garageSideId,
          ...item,
        };

        if (isFixable) {
          fixedDeclarationList.forEach((fixedItem, index) => {
            if (fixedItem?.id === item?.id) {
              newItem.isFixed = true;
            }
          });
        }
        if (
          user?.roleId === UserRole?.venddor &&
          newItem?.createdBy !== user?.userId
        ) {
          newItem.editable = false;
        } else {
          newItem.editable = true;
        }

        if (isReadOnly && newItem?.tobeFixed) {
          newItem.isFixed = true;
        }

        coordinates.push(newItem);
      });

    setsnapPoints(coordinates);
    setselectedDamageList(coordinates);
  }, [getDamageDeclarationByGarageId?.data, fixedDeclarationList]);

  useEffect(() => {
    // if (!flowType) {
    //   return;
    // }
    getData(isMarketPlace);
    // setTimeout(() => {
    //   getData();
    // }, 1000);
  }, []);
  const getData = (removePointsOnRequest) => {
    dispatch(
      VehicleActions.getDamageDeclarationByGarageIdRequest(
        vehicle_Data?.garageId,
        removePointsOnRequest
      )
    );
  };

  const removeDots = () => {
    dispatch(VehicleActions.getDamageDeclarationByGarageIdSuccess(null));
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', removeDots);

    return unsubscribe;
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('', removeDots);

    return unsubscribe;
  }, []);

  const onFixPressed = (damagedItem) => {
    dispatch(ProtectionPlanActions.changedFixedList(damagedItem));
    closeModal();
  };

  const loader = () => {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size={ICON_SIZE.l} color={Colors.primaryButton} />
      </View>
    );
  };

  return (
    <View
      style={[
        styles.inScroll,
        type === 'OnlySpots' && styles.onlySpotContainer,
      ]}>
      {isFocused &&
      (getDamageDeclarationByGarageId?.loading || removeDamagePoint?.loading)
        ? loader()
        : null}

      {type === 'OnlySpots' ? (
        <View style={styles.infoButton}>
          <MiddleText
            isBold
            text="Appearance"
            size={2.5}
            textTransform={'capitalize'}
          />

          <MiddleText
            text="Choose which cosmetic imperfections you would like to have fixed before taking delivery."
            style={styles.appearanceDescription}
            textTransform={'none'}
          />
        </View>
      ) : (
        <>
          <View style={[checkListType && styles.checkBoxWrapper]}>
            {checkListType ? (
              <View style={styles.checkBoxListNameWrapper}>
                <Text style={styles.checkListType}>{`[${checkListType}]`}</Text>
                <MiddleText
                  style={styles.checkBoxVehicleName}
                  size={1.5}
                  text={`${vehicle_Data?.year} ${vehicle_Data?.makeName} ${vehicle_Data?.modelName}`}
                  isBold
                />
              </View>
            ) : null}
          </View>

          <MiddleText
            style={styles.description}
            textTransform={'none'}
            size={1.65}
            text={`Click specific areas on the vehicle to list visible damage and markings. This gives potential buyers a clear representation of your vehicle.\n\n\n If no damage is detected, you can skip this step.`}
          />
        </>
      )}

      <DamageList
        hideEmptyListMessage
        list={selectedDamageList}
        onDamageItemPressed={onDamagePointPressed}
        onRemoveItem={onRemoveItem}
        disable={isReadOnly}
      />

      <DamageSides
        {...(type === 'OnlySpots' ? {style: styles.damageSides} : null)}
        snapPoints={snapPoints}
        onPointPressed={onPointPressed}
        onDamagePointPressed={onDamagePointPressed}
        disable={isReadOnly}
      />

      <Modal
        statusBarTranslucent={true}
        visible={modalVisible}
        closeModal={closeModal}>
        {damageListModalVisible && (
          <DamageType
            getData={getData}
            onDamageItemPressed={onDamageItemPressed}
            closeModal={closeModal}
          />
        )}
        {damageDetailsModalVisible && (
          <DamageDetails
            fixable={fixable}
            flowType={flowType}
            vehicle_Data={vehicle_Data}
            disable={isReadOnly || damageItemSingle.current?.editable === false}
            onFixPressed={onFixPressed}
            userRoleId={user?.roleId}
            closeModal={closeModal}
            onGoBack={closeDamageDetails}
            onDonePressed={onDonePressed}
            damageItem={damageItemSingle.current}
          />
        )}
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  onlySpotContainer: {
    marginVertical: '5%',
    alignSelf: 'center',
    width: '95%',
    borderRadius: responsiveWidth(5),
    overflow: 'hidden',
    backgroundColor: 'rgba(239, 239, 239, 0.05)',
    //TODO:
  },

  vehicleName: {
    paddingTop: '2%',
  },
  checkBoxWrapper: {
    paddingHorizontal: '4%',
    paddingTop: '5%',
    marginBottom: '3%',
  },
  checkBoxListNameWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkListType: {
    color: Colors.lightYellow,
    fontSize: responsiveFontSize(1.5),
  },

  checkBoxVehicleName: {
    marginVertical: 0,
    flex: 1,
    textAlign: 'left',
    marginLeft: '2%',
  },
  title: {
    marginTop: '3%',
  },

  inScroll: {
    flex: 1,
  },
  infoButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '8%',
  },
  appearanceDescription: {
    width: '90%',
    marginBottom: '5%',
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.small,
  },
  infoIcon: {
    marginRight: '3%',
    height: ICON_SIZE.m,
    width: ICON_SIZE.m,
  },
  infoText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    letterSpacing: responsiveWidth(0.1),
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.small,
  },
  description: {
    lineHeight: responsiveHeight(2.5),
    width: '90%',
    marginTop: responsiveHeight(4),
    alignSelf: 'center',
    textAlign: 'left',
  },

  damageSides: {
    height: responsiveHeight(70),
    width: responsiveWidth(80),

    marginHorizontal: '5%',
  },

  imageMapper: {
    marginVertical: responsiveHeight(3),
  },
  loader: {
    position: 'absolute',
    height: '100%',
    zIndex: 10,
    width: responsiveWidth(100),
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(52, 52, 52, 0.6)',
  },
});

export default DamageDeclaration;
