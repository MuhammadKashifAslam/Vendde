import React, {useCallback, useEffect, useRef} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {getHeaderUser, onCrossPressed} from '.';
import {DamageDeclaration} from '..';
import {Header, NavigationButton, PaginationSlider} from '../../Components';
import {Flow_Type} from '../../Constants';
import {useAddPreviousScreenInStack} from '../../CustomHooks';
//eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';

const AddVehicleStep5DamageDeclaration = ({navigation, route}: any) => {
  const disabled = route?.params?.disabled;
  const isDeliveryComplete = route?.params?.isDeliveryComplete;

  const addLastScreen = useAddPreviousScreenInStack();

  const isReadOnly = useRef(
    route?.params?.readOnly || disabled || false
  ).current;
  const user = useSelector((state: IState) => state?.user?.user);
  const addVehicleFrom = useSelector(
    (state: IState) => state?.vehicle?.addVehicleFrom
  );

  const isReviewVehicle = useSelector(
    (state: IState) => state.vehicle.isReviewVehicle
  );

  const dispatch = useDispatch();
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const selectedPipeLine = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  const flowType = route?.params?.flowType;
  const roleId = route?.params?.roleId;

  const funnelId = route?.params?.funnelId;
  const pipeLineItem = route?.params?.pipeLineItem;
  const checkListType = route?.params?.checkListType;
  const getPayload = route?.params?.getPayload;

  const headerUser = useRef(
    getHeaderUser(flowType, user, selectedPipeLine?.dealerId)
  ).current;

  const statusId = route?.params?.statusId;
  const linkedId = route?.params?.linkedId;
  useEffect(() => {
    addLastScreen(ROUTE.AddVehicleStep4UploadImages, flowType);
  }, []);

  const goToNextScreen = () => {
    navigation.navigate(getNextScreenName(), {
      flowType: flowType,
      checkListType: checkListType,
      funnelId: funnelId,
      roleId: roleId,
      pipeLineItem: pipeLineItem,
      getPayload: getPayload,
      statusId: statusId,
      linkedId: linkedId,
      disabled: disabled,
      isDeliveryComplete: isDeliveryComplete,
    });
  };

  const getNextScreenName = () => {
    if (flowType === Flow_Type.valutaion) {
      return ROUTE.ReviewValuationStep6History;
    } else if (flowType === Flow_Type.checkList) {
      return ROUTE.CheckList;
    }

    return ROUTE.AddVehicleStep6History;
  };

  const onGoBack = useCallback(() => {
    onCrossPressed(
      flowType,
      navigation,
      addVehicleFrom.data,
      dispatch,
      isReviewVehicle?.data
    );
  }, []);

  return (
    <View style={styles.container}>
      <Header
        title={'Damage Declarations'}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        text={headerUser.text}
        onBackPress={onGoBack}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <DamageDeclaration
          navigation={navigation}
          flowType={flowType}
          showNavigation={flowType === Flow_Type.checkList}
          isReadOnly={isReadOnly}
          checkListType={checkListType}
          vehicle_Data={vehicle_Data}
        />

        {checkListType
          ? null
          : !isReadOnly && (
              <PaginationSlider type={5} numberOfDots={7} disabled />
            )}

        {!isReadOnly || flowType === Flow_Type.checkList ? (
          <NavigationButton
            style={styles.navigationButton}
            onBackPressed={navigation.goBack}
            onNextPressed={goToNextScreen}
          />
        ) : null}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },
  navigationButton: {backgroundColor: Colors.settingHeader},
});

export default AddVehicleStep5DamageDeclaration;
