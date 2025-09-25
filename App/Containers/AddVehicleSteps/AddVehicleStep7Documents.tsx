import {useFocusEffect} from '@react-navigation/core';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {getCreationProgressValue, getHeaderUser, onCrossPressed} from '.';
import {
  AddVehiclePicker,
  AvoideKeyBoard,
  DatePicker,
  Header,
  Loader,
  NavigationButton,
  NotificationHeading,
  PaginationSlider,
  TakeDocumentsPictures,
  TextInput,
  UploadLicence,
} from '../../Components';
import {
  Documents_List,
  Flow_Type,
  newdateFormatTemp,
  PaymentFrequencyList,
  Standards,
  Toast_Types,
  UserRole,
  VEHICLE_FIELDS,
} from '../../Constants';
import {
  FunnelActions,
  PipeLineActions,
  VehicleActions,
} from '../../Constants/ActionNames';
import {cloneDeep} from '../../Utilities';
// eslint-disable-next-line
import {Switch} from 'react-native-gesture-handler';
import {useAddPreviousScreenInStack} from '../../CustomHooks';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {PICKERBORDERRADIUS} from '../../Themes/Helpers';
import {
  catchError,
  checkIfEmpty,
  onNumberChange,
  PICKER_TITLES,
} from '../../Utilities';

const AddVehicleStep7Documents = ({navigation, route}: any) => {
  const flowType = route?.params?.flowType;
  const dispatch = useDispatch();
  const licenseResponse = useRef({
    validated: false,
    message: 'License is missing',
  });
  const [currentOpenPicker, setcurrentOpenPicker] = useState('');
  const user = useSelector((state: IState) => state?.user?.user);
  const [disableFields, setdisableFields] = useState(true);
  const garageIdDocuments = useSelector(
    (state: IState) => state?.funnel?.garageIdDocuments
  );
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const [isFullyPaid, setisFullyPaid] = useState(
    vehicle_Data?.vehicleFullyPaid || false
  );
  const addGarageDisclousure = useSelector(
    (state: IState) => state?.vehicle?.addGarageDisclousure
  );
  const getGarageDisclousure = useSelector(
    (state: IState) => state?.vehicle?.getGarageDisclousure
  );

  const [isFocused, setisFocused]: any = useState(true);
  const addVehicleFrom = useSelector(
    (state: IState) => state?.vehicle?.addVehicleFrom
  );
  const isReviewVehicle = useSelector(
    (state: IState) => state.vehicle.isReviewVehicle
  );
  const selectedPipeLine = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  const isDataChanged: any = useRef(false);
  const [documentsList, setdocumentsList]: any = useState([]);

  const scrollRef: any = useRef<ScrollView>(null);

  const selectedData: any = useRef({
    purchaseDate: '',
    paymentFrequency: '',
    financeRate: '',
    purchaseFrom: '',
    garageId: vehicle_Data.garageId,
    garageDisclosureId: 0,
    lienAmount: 0,
    vehicleFullyPaid: false,
  });

  const [purchasePrice, setpurchasePrice]: any = useState('');
  const [purchaseFrom, setpurchaseFrom]: any = useState('');
  const [paymentAmount, setpaymentAmount]: any = useState('');
  const [amountOwing, setamountOwing]: any = useState('');
  const [financeRate, setfinanceRate]: any = useState('');
  const [selectedDate, setSelectedDate]: any = useState('');
  const purchaseFromFocus = useRef<any>('');
  const paymentAmountFocus = useRef<any>('');
  const financeFocus: any = useRef<any>('');

  const AmountOwingFocus: any = useRef<any>('');
  const [informationCheck, setInformationCheck]: any = useState(false);
  const headerUser: any = useRef(
    getHeaderUser(flowType, user, selectedPipeLine?.dealerId)
  ).current;

  const addLastScreen = useAddPreviousScreenInStack();

  const onAmountOwingChagne = (text: any) => {
    onNumberChange(text, setamountOwing, Standards.price);
  };

  const onFinanceRateChanged = (text: any) => {
    text = text?.replace(/\%/gi, '').replace(/^\s+|\s+$/g, '');
    try {
      if (text?.replace(/^\s+|\s+$/g, '') === '') {
        setfinanceRate('');
        return;
      } else if (text[text.length - 1] === '.') {
        let length = text.split('.').length;
        if (length < 3) {
          setfinanceRate(text + '');
        }
        return;
      }

      let testText = parseFloat(text);

      if (!isNaN(testText)) {
        setfinanceRate(testText + '');
      }
    } catch (e) {}

    //    setfinanceRate(text);

    // onNumberChange(text, setfinanceRate, Standards.price);
  };

  const goToNextScreen = () => {
    // if (
    //   checkIfEmpty(
    //     selectedData.current.purchaseDate,
    //     'Purchase Date is Required'
    //   )
    // ) {
    //   scrollRef.current.scrollTo({
    //     y: responsiveHeight(12),
    //     animated: true,
    //   });
    //   return;
    // }

    // if (checkIfEmpty(purchasePrice, 'Purchase Price is Required')) {
    //   scrollRef.current.scrollTo({
    //     y: responsiveHeight(17),
    //     animated: true,
    //   });
    //   return;
    // }

    // if (('' + purchasePrice).replace(/^\s+|\s+$/g, '') === '0') {
    //   catchError("Purchase Price can't be zero");
    //   scrollRef.current.scrollTo({
    //     y: responsiveHeight(17),
    //     animated: true,
    //   });

    //   return;
    // }

    // if (checkIfEmpty(purchaseFrom, 'Purchase From field is Required')) {
    //   scrollRef.current.scrollTo({
    //     y: responsiveHeight(27),
    //     animated: true,
    //   });
    //   return;
    // }

    if (!isFullyPaid) {
      if (
        checkIfEmpty(
          selectedData.current.paymentFrequency,
          'Payment Frequency is Required'
        )
      ) {
        scrollRef.current.scrollTo({
          y: responsiveHeight(40),
          animated: true,
        });
        setTimeout(() => {
          setcurrentOpenPicker(PICKER_TITLES.VAl_PAYMENT_FREQUENCY);
        }, 800);

        return;
      }
      if (checkIfEmpty(paymentAmount, 'Payment amount is Required')) {
        scrollRef.current.scrollTo({
          y: responsiveHeight(37),
          animated: true,
        });
        return;
      }

      if (('' + paymentAmount).replace(/^\s+|\s+$/g, '') === '0') {
        catchError("Payment amount can't be zero");
        scrollRef.current.scrollTo({
          y: responsiveHeight(37),
          animated: true,
        });

        return;
      }

      if (
        checkIfEmpty(
          financeRate >= 50 ? 0 : financeRate > 50,
          'Finance rate must be less then 50'
        )
      ) {
        scrollRef.current.scrollTo({
          y: responsiveHeight(47),
          animated: true,
        });

        return;
      }

      //
      if (checkIfEmpty(financeRate, 'Finance is Required')) {
        scrollRef.current.scrollTo({
          y: responsiveHeight(47),
          animated: true,
        });

        return;
      }

      if (('' + financeRate).replace(/^\s+|\s+$/g, '') === '0') {
        catchError("Finance rate can't be zero");
        scrollRef.current.scrollTo({
          y: responsiveHeight(47),
          animated: true,
        });

        return;
      }

      //TODO:
      if (checkIfEmpty(amountOwing, 'Amount owing is Required')) {
        scrollRef.current.scrollTo({
          y: responsiveHeight(67),
          animated: true,
        });
        return;
      }
      if (('' + amountOwing).replace(/^\s+|\s+$/g, '') === '0') {
        catchError("Amount owing can't be zero");
        scrollRef.current.scrollTo({
          y: responsiveHeight(55),
          animated: true,
        });
        return;
      }
    }

    if (disableFields) {
      if (licenseResponse.current.validated === false) {
        checkIfEmpty('', licenseResponse.current.message);
        return;
      }
    } else if (
      ![Flow_Type.editVehice, undefined, null, ''].includes(flowType)
    ) {
      if (
        checkIfEmpty(
          user?.licenseImageFront,
          "Please upload the front of your driver's license"
        )
      ) {
        scrollRef.current.scrollTo({
          y: responsiveHeight(70),
          animated: true,
        });

        return;
      }

      if (
        checkIfEmpty(
          user?.licenseImageBack,
          "Please upload the back of your driver's license"
        )
      ) {
        scrollRef.current.scrollTo({
          y: responsiveHeight(70),
          animated: true,
        });

        return;
      }
    }

    let index = 1;

    let data = {
      documents: [],
      disclosureData: null,
    };

    for (const item of documentsList) {
      if (!item.image && item.isMandatory && !item?.notApplicable) {
        scrollRef.current.scrollTo({
          y: responsiveHeight(70) + responsiveHeight(25) * index,
          animated: true,
        });
        catchError('Please add all essential documents', Toast_Types.error);
        return;
      }
      index++;
    }

    if (!informationCheck) {
      catchError(
        'Please check that your information is accurate',
        Toast_Types.error
      );
      return;
    }

    const newArr = documentsList.filter((item: any) => {
      if (item.image) {
        item.garageId = vehicle_Data.garageId;
        return true;
      } else {
        return false;
      }
    });
    data.documents = newArr;
    // dispatch(
    //   VehicleActions.uploadDocumentsRequest(newArr, getNextScreenName())
    // );
    let Price =
      amountOwing === 0 ? 0 : parseInt(amountOwing?.replace(/,/g, ''));
    let disclosureData = {
      ...vehicle_Data,
      ...selectedData.current,
      purchasePrice: parseInt(purchasePrice?.replace(/,/g, '')),
      paymentAmount:
        paymentAmount === null ||
        paymentAmount?.replace(/^\s+|\s+$/g, '') === ''
          ? 0
          : parseInt(paymentAmount?.replace(/,/g, '')),
      purchaseFrom: purchaseFrom,
      financeRate: financeRate,
      lienAmount: Price,
      vehicleFullyPaid: isFullyPaid ? true : false,
      isVehicleFullyPaid: isFullyPaid ? true : false,
      creationProgress: getCreationProgressValue(
        vehicle_Data?.creationProgress,
        7,
        flowType
      ),
      isPaymentTabEditing: false,
    };

    if (!disclosureData?.financeRate) {
      delete disclosureData?.financeRate;
    }

    if (!disclosureData?.paymentFrequency) {
      delete disclosureData?.paymentFrequency;
    }

    if (!disclosureData?.purchaseDate) {
      delete disclosureData?.purchaseDate;
    }

    if (!disclosureData?.financeRate) {
      delete disclosureData?.financeRate;
    }

    if (!disclosureData?.purchaseFrom) {
      delete disclosureData?.purchaseFrom;
    }

    data.disclosureData = disclosureData;

    if (flowType === Flow_Type.pipeLine) {
      let pipeLineGarageImteToUpdate = {
        ...selectedPipeLine,
        garageItem: {
          ...selectedPipeLine?.garageItem,
          ...disclosureData,
        },
      };

      dispatch(
        PipeLineActions.pipeLineDetailsUpdate(pipeLineGarageImteToUpdate)
      );
    }

    dispatch(VehicleActions.addVehicleField(disclosureData));
    postStepData(data);
  };

  const getNextScreenName = () => {
    if (flowType === Flow_Type.valutaion) {
      return ROUTE.GetValuationsValue;
    }

    if (disableFields) {
      if (user?.roleId === UserRole?.venddor) {
        return ROUTE.MuverValuation;
      } else if (user?.roleId === UserRole?.venddealler) {
        return ROUTE.MuvologistValuation;
      }
    }
    return ROUTE.GetValuationScreen;
  };

  const onFocusChange = (name: any) => {
    if (name === 'price') {
      purchaseFromFocus.current.focus();
    } else if (name === 'from') {
      paymentAmountFocus.current.focus();
    } else if (name === 'Amount') {
      AmountOwingFocus?.current?.focus();
    } else if (name === 'finance') {
      financeFocus.current.focus();
    }
  };

  const postStepData = (disclosureData: any) => {
    dispatch(
      VehicleActions.addGarageDisclousureRequest(
        disclosureData,
        getNextScreenName()
      )
    );
  };

  const onAllCaptured = () => {
    setInformationCheck(!informationCheck);
  };

  const onCheckBoxPressed = () => {
    setcurrentOpenPicker('');

    if (!isFullyPaid) {
      selectedData.current.paymentFrequency = '';
      setfinanceRate('');
      setamountOwing('');
      setpaymentAmount('');
    } else {
      selectedData.current.paymentFrequency =
        getGarageDisclousure?.vehicleModalData?.result?.paymentFrequency;
      onNumberChange(
        getGarageDisclousure?.vehicleModalData?.result?.lienAmount + '',
        setamountOwing,
        Standards.price
      );
      onNumberChange(
        getGarageDisclousure?.vehicleModalData?.result?.paymentAmount + '',
        setpaymentAmount,
        Standards.price
      );
      onFinanceRateChanged(
        getGarageDisclousure?.vehicleModalData?.result?.financeRate + '' || ''
      );
    }

    let list = cloneDeep(documentsList);

    if (list?.length) {
      list[2].notApplicable = !isFullyPaid;
      list[2].image = null;
    }

    setdocumentsList([...list]);

    setisFullyPaid((p) => !p);
  };

  const onGoBack = useCallback(() => {
    onCrossPressed(
      flowType,
      navigation,
      addVehicleFrom.data,
      dispatch,
      isReviewVehicle?.data
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSelectDate = (date: any) => {
    setSelectedDate(date);
    let data = {
      purchaseDate: newdateFormatTemp(date),
    };

    onChangeData(data, false);
  };

  const onChangeData = (data: any, isFirstTime: any) => {
    if (!isFirstTime) {
      isDataChanged.current = true;
    }
    selectedData.current = {...selectedData.current, ...data};
  };

  const onPurchasePriceChanged = (text: any) => {
    onNumberChange(text, setpurchasePrice, Standards.price);
  };

  const onPaymentFrequencyChanged = (option: any) => {
    if (selectedData.current.paymentFrequency === option.name) {
      setcurrentOpenPicker('');
    } else {
      addFieldToData(VEHICLE_FIELDS.paymentFrequency, option.name);
      setcurrentOpenPicker('');
    }
  };

  // const onfinanceRateChanged = (option) => {
  //   if (selectedData.current.financeRate === option.name) {
  //     setcurrentOpenPicker('');
  //   } else {
  //     addFieldToData(VEHICLE_FIELDS.financeRate, option.name);
  //     setcurrentOpenPicker('');
  //   }
  // };

  useEffect(() => {
    if (getGarageDisclousure?.vehicleModalData?.result) {
      if (
        getGarageDisclousure?.vehicleModalData?.result?.vehicleFullyPaid ===
        null
      ) {
        setisFullyPaid(false);
      } else {
        setisFullyPaid(
          getGarageDisclousure?.vehicleModalData?.result?.vehicleFullyPaid
        );
      }
      let data = {
        ...(getGarageDisclousure?.vehicleModalData?.result?.purchaseDate
          ? {
              purchaseDate: newdateFormatTemp(
                getGarageDisclousure?.vehicleModalData?.result?.purchaseDate
              ),
            }
          : null),

        paymentFrequency:
          getGarageDisclousure?.vehicleModalData?.result?.paymentFrequency,
        financeRate:
          getGarageDisclousure?.vehicleModalData?.result?.financeRate,
        garageDisclosureId:
          getGarageDisclousure?.vehicleModalData?.result?.garageDisclosureId,
        lienAmount: getGarageDisclousure?.vehicleModalData?.result?.lienAmount,
        vehicleFullyPaid:
          getGarageDisclousure?.vehicleModalData?.result?.vehicleFullyPaid ===
          null
            ? false
            : getGarageDisclousure?.vehicleModalData?.result?.vehicleFullyPaid,
        garageId: vehicle_Data.garageId,
      };

      onChangeData(data, true);

      onFinanceRateChanged(
        getGarageDisclousure?.vehicleModalData?.result?.financeRate + '' || ''
      );

      onNumberChange(
        getGarageDisclousure?.vehicleModalData?.result?.lienAmount + '',
        setamountOwing,
        Standards.price
      );
      onNumberChange(
        getGarageDisclousure?.vehicleModalData?.result?.paymentAmount + '',
        setpaymentAmount,
        Standards.price
      );

      onNumberChange(
        getGarageDisclousure?.vehicleModalData?.result?.purchasePrice + '',
        setpurchasePrice,
        Standards.price
      );
      setpurchaseFrom(
        getGarageDisclousure?.vehicleModalData?.result?.purchaseFrom
      );

      if (getGarageDisclousure?.vehicleModalData?.result?.purchaseDate) {
        setSelectedDate(
          new Date(getGarageDisclousure?.vehicleModalData?.result?.purchaseDate)
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getGarageDisclousure?.vehicleModalData]);
  useEffect(() => {
    let list = cloneDeep(Documents_List(flowType, isFullyPaid));

    list = list.map((item: any) => {
      item.garageId = vehicle_Data.garageId;
      return item;
    });

    let docList = garageIdDocuments?.data?.result;

    if (docList) {
      list = list.map((item: any) => {
        const found = docList.find((docItem: any) => {
          return docItem.attachmentType === item.imageType;
        });
        if (found) {
          item.image = {
            uri: found.imagePath,
          };
        }
        return item;
      });
      setdocumentsList(list);
    } else {
      setdocumentsList(list);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [garageIdDocuments.data]);

  useEffect(() => {
    if (flowType) {
      dispatch(
        VehicleActions.getGarageDisclousureRequest(vehicle_Data.garageId, true)
      );
      let data = {
        garageId: vehicle_Data?.garageId,
        addedById: vehicle_Data?.addedById || user?.userId,
      };

      dispatch(FunnelActions.getDocumentByGarageIdRequest(data));
    }
    //eslint-disable-next-line
  }, []);

  useEffect(() => {
    addLastScreen(ROUTE.AddVehicleStep6History, flowType);
    if (
      user?.roleId === UserRole?.member ||
      (flowType !== Flow_Type.pipeLine && flowType !== Flow_Type.inprocess)
    ) {
      setdisableFields(false);
    } else {
      setdisableFields(true);
    }
    const unsubscribe = navigation.addListener('blur', () => {
      setisFocused(false);

      isDataChanged.current = false;
    });

    return unsubscribe;
  }, []);

  useFocusEffect(
    useCallback(() => {
      setisFocused(true);
    }, [])
  );

  const addFieldToData = (key: any, value: any) => {
    let data: any = {};
    data[key] = value;
    onChangeData(data, false);
  };

  const onPaymentAmountChanged = (text: any) => {
    onNumberChange(text, setpaymentAmount, Standards.price);
  };

  const onResponseBackFromLicense = (response: any) => {
    licenseResponse.current = response;
  };

  const isPickerEditable = () => {
    return disableFields ? false : isFullyPaid ? false : true;
  };
  return (
    <View style={styles.container}>
      <Loader
        fullScreen
        loading={
          (addGarageDisclousure.loading || getGarageDisclousure.loading) &&
          isFocused
        }
      />

      <Header
        title={'Documents'}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        onBackPress={onGoBack}
        muver={headerUser.data}
        text={headerUser.text}
      />

      <AvoideKeyBoard>
        <ScrollView showsVerticalScrollIndicator={false} ref={scrollRef}>
          <View style={styles.inScroll}>
            <NotificationHeading
              containerStyle={styles?.toggleStyle}
              title="Vehicle Is Fully Paid For"
              // type="Sub_Header"
              textTransform={'none'}
              rightComponent={
                <Switch
                  disabled={disableFields}
                  trackColor={{
                    false: Colors.switch_track_false,
                    true: Colors.stickerGreen,
                  }}
                  style={{transform: [{scaleX: 1.1}, {scaleY: 1.1}]}}
                  thumbColor={Colors.switch_thumnail}
                  ios_backgroundColor={Colors.ios_switchBackground}
                  onValueChange={onCheckBoxPressed}
                  value={isFullyPaid}
                />
              }
            />
            <DatePicker
              disabled={disableFields}
              placeHolder={'12/02/2020'}
              itemContainerStyle={[
                styles.textInputContainer,
                styles?.paymentAmountStyle,
              ]}
              itemStyle={styles.textInputView}
              selectedDate={selectedDate}
              onPressSave={onSelectDate}
              maximumDate={new Date()}
              title={'Estimated Purchase Date'}
              titleStyle={styles?.titleStyles}
            />

            <TextInput
              disabled={disableFields}
              titleStyle={styles?.titleStyles}
              containerStyle={styles.textInputContainer}
              title={'Estimated Purchase Price'}
              type={'PriceInput'}
              isCarFaxCapital
              keyboardType={'number-pad'}
              placeholder={`${!disableFields ? '$' : ''} 35,000`}
              onChangeText={onPurchasePriceChanged}
              value={purchasePrice + ''}
              placeholderTextColor={Colors.placeHolder}
              style={[
                styles.textInputView,
                disableFields ? styles.disableTextInput : null,
              ]}
              onSubmitEditing={() => onFocusChange('price')}
            />

            <TextInput
              disabled={disableFields}
              isCarFaxCapital
              ref={purchaseFromFocus}
              containerStyle={styles.textInputContainer}
              title={'Purchased From'}
              value={purchaseFrom}
              onChangeText={setpurchaseFrom}
              keyboardType={'name-phone-pad'}
              placeholder={'ex. Main St Dealer'}
              placeholderTextColor={Colors.placeHolder}
              style={[
                styles.textInputView,
                disableFields ? styles.disableTextInput : null,
              ]}
              titleStyle={styles?.titleStyles}
              onSubmitEditing={() => onFocusChange('from')}
            />

            <AddVehiclePicker
              editable={isPickerEditable()}
              currentOpenPicker={currentOpenPicker}
              disable={isFullyPaid}
              setcurrentOpenPicker={setcurrentOpenPicker}
              optionsContainer={isFullyPaid && styles.disable}
              titleStyle={isFullyPaid && styles.disable}
              optionsView={[styles.picker, isFullyPaid && styles.disable]}
              title={PICKER_TITLES.VAl_PAYMENT_FREQUENCY}
              value={selectedData.current.paymentFrequency}
              options={PaymentFrequencyList}
              onOptionSelect={onPaymentFrequencyChanged}
            />

            <TextInput
              disabled={disableFields}
              ref={paymentAmountFocus}
              editable={!isFullyPaid}
              containerStyle={[
                styles.textInputContainer,
                styles?.paymentAmountStyle,
                isFullyPaid && styles.disabledTextInput,
              ]}
              title={'Estimated Payment Amount'}
              isCarFaxCapital
              type={'PriceInput'}
              keyboardType={'number-pad'}
              value={paymentAmount + ''}
              onChangeText={onPaymentAmountChanged}
              placeholder={'ex. $175'}
              placeholderTextColor={Colors.placeHolder}
              style={[
                styles.textInputView,
                disableFields ? styles.disableTextInput : null,
              ]}
              titleStyle={styles?.titleStyles}
              onSubmitEditing={() => onFocusChange('finance')}
            />

            <TextInput
              disabled={disableFields}
              ref={financeFocus}
              editable={!isFullyPaid}
              containerStyle={[
                styles.textInputContainer,
                isFullyPaid && styles.disabledTextInput,
              ]}
              type={'PercentageInput'}
              isCarFaxCapital
              title={'Estimated Finance Rate'}
              keyboardType={'decimal-pad'}
              placeholder={'ex. 4.21'}
              maxLength={7}
              value={financeRate + ''}
              titleStyle={styles?.titleStyles}
              onChangeText={onFinanceRateChanged}
              placeholderTextColor={Colors.placeHolder}
              style={[
                styles.textInputView,
                disableFields ? styles.disableTextInput : null,
              ]}
              onSubmitEditing={() => onFocusChange('Amount')}
            />

            <TextInput
              disabled={disableFields}
              ref={AmountOwingFocus}
              editable={!isFullyPaid}
              containerStyle={[
                styles.textInputContainer,
                isFullyPaid && styles.disabledTextInput,
              ]}
              isCarFaxCapital
              title={'Estimated Amount Owing'}
              type={'PriceInput'}
              keyboardType={'number-pad'}
              placeholder={'ex. $20,000'}
              value={amountOwing + ''}
              onChangeText={onAmountOwingChagne}
              titleStyle={styles?.titleStyles}
              placeholderTextColor={Colors.placeHolder}
              style={[
                styles.textInputView,
                disableFields ? styles.disableTextInput : null,
              ]}
            />

            {/* <AddVehiclePicker
              editable={isPickerEditable()}
              currentOpenPicker={currentOpenPicker}
              disable={isFullyPaid}
              optionsView={isFullyPaid && styles.disable}
              optionsContainer={isFullyPaid && styles.disable}
              setcurrentOpenPicker={setcurrentOpenPicker}
              equal
              titleStyle={isFullyPaid && styles.disable}
              title={PICKER_TITLES.VAL_FINANCE_RATE}
              value={selectedData.current.financeRate}
              options={FinanceRateList}
              onOptionSelect={onfinanceRateChanged}
            /> */}
          </View>

          <UploadLicence
            withStatus
            flowType={flowType}
            item={vehicle_Data}
            title={'Driver’s License'}
            {...(disableFields
              ? {responseBack: onResponseBackFromLicense}
              : null)}
            type={'WithoutScanner'}
            disabled={disableFields}
            style={styles.uploadLicense}
          />

          <TakeDocumentsPictures
            disabled={disableFields}
            documentsList={documentsList}
            allImageUpload={onAllCaptured}
            isFullyPaid={isFullyPaid}
            setdocumentsList={setdocumentsList}
          />
          <PaginationSlider type={7} numberOfDots={7} disabled />
          <NavigationButton
            style={styles.navigationButton}
            onBackPressed={navigation.goBack}
            onNextPressed={goToNextScreen}
          />
        </ScrollView>
      </AvoideKeyBoard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },

  heading: {
    marginBottom: '3%',
  },

  inScroll: {
    flex: 1,
    minHeight: responsiveHeight(91),
    paddingHorizontal: '5%',
    marginBottom: responsiveHeight(5),
  },
  disable: {
    opacity: 0.3,
  },
  titleStyles: {
    fontFamily: Fonts?.bold,
    marginLeft: responsiveWidth(2),
    textTransform: 'none',
  },
  checkBox: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 0,
    paddingVertical: responsiveHeight(1.5),
  },
  toggleStyle: {
    paddingTop: responsiveHeight(2),
  },
  checkBoxLable: {
    marginRight: '20%',
  },
  rowTextInputDollar: {
    color: Colors.white,
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(1.3),
  },
  textInputView: {
    ...PICKERBORDERRADIUS,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    backgroundColor: Colors?.pickerNewColor,
    paddingHorizontal: responsiveWidth(4),
    height: responsiveHeight(5.5),
    width: '100%',
    borderColor: Colors.optionsView,
    borderWidth: responsiveFontSize(0.1),
  },

  disableTextInput: {
    lineHeight: responsiveHeight(5.5),
    ...PICKERBORDERRADIUS,
    overflow: 'hidden',
  },

  textInputContainer: {
    paddingBottom: responsiveFontSize(2.5),
  },
  paymentAmountStyle: {
    marginTop: responsiveHeight(2.5),
  },

  picker: {borderWidth: 0},

  disabledTextInput: {
    opacity: 0.4,
  },
  uploadLicense: {
    width: '90%',
  },
  customTitleStyle: {
    textTransform: 'capitalize',
  },
  navigationButton: {backgroundColor: Colors.settingHeader},
});

export default AddVehicleStep7Documents;
