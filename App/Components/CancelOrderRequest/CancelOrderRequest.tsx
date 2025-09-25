import React, {useRef, useState} from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  View,
  Text,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  GradientButton,
  Header,
  Loader,
  MainHeader,
  MiddleText,
  TextInput,
} from '../../Components';
import {FONT_SIZE, IOS, UserRole} from '../../Constants';
import {
  CategoryActions,
  FunnelActions,
  PipeLineActions,
  VehicleActions,
} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {simpleImageUpload} from '../../Sagas/UserSaga';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import {
  catchError,
  getImageNameFromUri,
  capitalizeFirstLertter,
} from '../../Utilities';
import {getImage} from '../../Libraries';
import AddButton from '../AddButton/AddButton';
import MultiLineTextInput from '../MultiLineTextInput/MultiLineTextInput';
interface Props {
  closeModal?(): void;
  isModal?: any;
  isSubmitButtonVisible?: Boolean;
  roleId?: number;
  agreement?: any;
  orderDetailType?: any;
  orderFunnelId?: any;
  filter?: any;
  dealType?: any;
  type?: any;
  navigation?: any;
  onChangeData?(item: any): void;
  selectedItem?: any;
}
const CancelOrderRequest: React.FC<Props> = ({
  closeModal,
  orderFunnelId,
  isModal,
  navigation,
  agreement,
  roleId,

  onChangeData,
  type = 'cancelTransaction',
  selectedItem,
}) => {
  const cancellationReq = useRef(
    type === 'returnTransactionRequest'
      ? ''
      : roleId === UserRole?.member
      ? ''
      : agreement?.memberCancellationComment || ''
  );
  const returnTransaction = useSelector(
    (state: IState) => state?.category?.returnTransaction
  );

  const submitLoading = useSelector(
    (state: IState) => state?.funnel?.signAgreement?.loading
  );
  const [loader, setloader] = useState(false);
  const selectedId = useRef(0);
  const dispatch = useDispatch();
  const [imageLoader, setImageLoader] = useState(false);
  const [data, setdata] = useState([
    roleId === UserRole?.member && {addButton: true},
  ]);
  const [indexValue, setIndex] = useState(0);
  const isChange = useRef(false);
  const imageList = useRef({
    imageUrl1: '',
    imageUrl2: '',
    imageUrl3: '',
    imageUrl4: '',
    imageUrl5: '',
  });
  const [reason, setreason] = useState('');
  const imageList2 = useRef([]);
  const onAddCancellationReason = (text: any) => {
    cancellationReq.current = text;
    setreason(text);
  };
  const keyExtractor = (index: any) => index.toString();

  const memberSubmitCancelOrder = () => {
    if (cancellationReq?.current?.length) {
      let payLoad = {
        id: agreement.id,
        isSellerApproved: false,
        isDealerApproved: false,
        dealStatus: 3,
        orderFunnelId: orderFunnelId,
        modificationType: 'CANCEL-REQUEST',
        memberCancellationComment: cancellationReq?.current,
      };

      dispatch(
        FunnelActions.signAgreementRequest(payLoad, {}, () => {
          closeModal();
          dispatch(VehicleActions?.reloadGarage());
          dispatch(VehicleActions?.onToggleFavorite());

          navigation && navigation.navigate(ROUTE.MYCARS);
        })
      );
    } else {
      catchError('Add Comments before cancelling the order.');
    }
  };
  const onReturnRequest = () => {
    if (cancellationReq?.current?.length) {
      if (imageList2?.current?.length) {
        let payload = {
          garageId: selectedItem?.garageId,
          reason: cancellationReq?.current,
          images: imageList2?.current?.length ? imageList2?.current : null,
        };
        dispatch(CategoryActions.returnTransactionRequest(payload, closeModal));
      } else {
        catchError(
          'Add at least one picture before submitting return request.'
        );
      }
    } else {
      catchError('Add reason before submitting return request.');
    }
  };
  const muvologistSubmitOrder = (id: any) => {
    selectedId.current = id;

    setloader(true);
    let payLoad = {
      id: agreement?.id,
      isDealerApproved: false,
      ...(id === 1 ? {isSellerApproved: true} : null),
      dealStatus: id === 1 ? 4 : 6,
      orderFunnelId: orderFunnelId,
      modificationType: id === 1 ? 'REVERT-CHANGES' : 'ORDER-CANCELLED',
      venddeCancellationComment: cancellationReq?.current,
    };

    dispatch(FunnelActions.signAgreementRequest(payLoad, {}, onSuccess));
  };
  const onSuccess = () => {
    let dealType = selectedItem?.orderFunnel?.orderFunnelTypeId;
    let payLoadData = {
      ...selectedItem,
      orderFunnel: {
        ...selectedItem?.orderFunnel,
        agreement: {
          ...selectedItem?.orderFunnel?.agreement,
          dealStatus: selectedId?.current === 1 ? 4 : 6,
          isSellerApproved: true,
        },
      },
    };
    if (dealType === 2 || dealType === 3) {
      if (selectedId?.current === 2) {
        dispatch(PipeLineActions.pipeLineDetailsDeleteItem(selectedItem?.id));

        catchError('Deal Successfully cancelled.');
      } else {
        dispatch(PipeLineActions.pipeLineDetailsUpdate(payLoadData));
        catchError('Deal Successfully reverted.');
      }
    } else {
      if (selectedId?.current === 2) {
        dispatch(
          PipeLineActions.pipeLineDetailsInprocessDeleteItem(selectedItem?.id)
        );
      } else {
        dispatch(PipeLineActions.pipeLineDetailsInprocessUpdate(payLoadData));
      }
    }

    closeModal();
    setloader(false);
  };
  const updatedData = (data: any) => {
    onChangeData(data);
  };

  const setResponseToList = (response: any) => {
    imageList2?.current?.push(response?.result);
    if (!imageList?.current?.imageUrl1) {
      imageList.current.imageUrl1 = response?.result;
      let data = {
        imageUrl1: imageList?.current?.imageUrl1,
      };
      updatedData(data);
      setImageLoader(false);
    } else if (!imageList?.current?.imageUrl2) {
      imageList.current.imageUrl2 = response?.result;
      let data = {
        imageUrl2: imageList?.current?.imageUrl2,
      };
      onChangeData(data);

      setImageLoader(false);
    } else if (!imageList?.current?.imageUrl3) {
      imageList.current.imageUrl3 = response?.result;
      let data = {
        imageUrl3: imageList?.current?.imageUrl3,
      };
      onChangeData(data);
      setImageLoader(false);
    } else if (!imageList?.current?.imageUrl4) {
      imageList.current.imageUrl4 = response?.result;
      let data = {
        imageUrl4: imageList?.current?.imageUrl4,
      };
      onChangeData(data);
      setImageLoader(false);
    } else if (!imageList?.current?.imageUrl5) {
      imageList.current.imageUrl5 = response?.result;
      let data = {
        imageUrl5: imageList?.current?.imageUrl5,
      };
      onChangeData(data);
      setImageLoader(false);
    } else {
      setImageLoader(false);
      return;
    }
  };

  const getImageFromPhone = async () => {
    isChange.current = true;
    const imageResponse = await getImage();
    setImageLoader(true);
    if (imageResponse?.success) {
      if (imageResponse?.imageData) {
        let newList = [...data];

        let val = {
          image: imageResponse?.imageData,
        };

        if (newList.length) {
          newList.splice(newList.length - 1, 0, val);
        } else {
          newList.push(val);
        }

        setdata([...newList]);
        const filteredList = newList.filter((item, index) => {
          return index === indexValue;
        });
        let data1 = {
          image: [...filteredList],
        };
        let image = getImageNameFromUri(data1?.image[0]?.image);
        const body = new FormData();
        const newFile = {
          uri: data1?.image[0]?.image,
          name: `${image?.name}.${image?.type}`,
          type: `image/${image?.type}`,
        };
        body.append('files', newFile);

        const response = await simpleImageUpload(body);
        if (response) {
          setResponseToList(response);
        }
      }
    }
  };
  const renderItem = ({item, index}: any) => {
    setIndex(index);
    return item.addButton && index < 5 ? (
      <AddButton
        containerStyle={styles.imageOverlayButton}
        onPress={getImageFromPhone}
      />
    ) : (
      <View>
        {index < 5 ? (
          <Image
            loaderType="ActivityIndicator"
            style={item.image ? styles.imageCaptured : styles.imageOverlay}
            source={{uri: item.image ? item?.image : ''}}
            resizeMode={'cover'}
          />
        ) : null}
      </View>
    );
  };
  return type === 'returnTransactionRequest' ? (
    <View style={styles.container}>
      <View style={styles?.mainViewReturnVehicle}>
        <Header
          onBackPress={closeModal}
          type={'Setting_Header'}
          title={'Return'}
          isNestedTitle={
            selectedItem?.year +
            ' ' +
            selectedItem?.makeName +
            ' ' +
            selectedItem?.modelName
          }
          iconStyle={styles.iconStyle}
        />

        <ScrollView style={styles.scrollContainer}>
          {/* <MiddleText
            style={styles.headingText}
            left
            size={2.5}
            text={`Return of ${
              selectedItem?.year +
              ' ' +
              selectedItem?.makeName +
              ' ' +
              selectedItem?.modelName
            }`}
          /> */}

          <Loader fullScreen loading={returnTransaction?.loading} />
          {/* <MultiLineTextInput
            heading={'Briefly tell us why you wish to return the vehicle.'}
            headingStyle={styles?.headingStyle}
            containerStyle={styles.accessoriesContainer}
            textInputStyle={styles.multiLineTextInput}
            value={cancellationReq.current}
            editable={
              roleId === UserRole?.venddealler || roleId === UserRole?.venddor
                ? false
                : true
            }
            showLength={false}
            placeHolderText={'Enter your reason here.'}
            onChangeText={onAddCancellationReason}
          /> */}
          <Text style={styles.subHeadingText}>
            Briefly tell us why you wish to return the vehicle.
          </Text>
          <TextInput
            placeholder={'Enter your reason here.'}
            placeholderTextColor={Colors.lightText}
            style={[styles.textInput, reason ? styles.whenValueExists : null]}
            onChangeText={(text) => onAddCancellationReason(text)}
            value={reason}
          />
          {roleId === UserRole?.member ? (
            <>
              <View style={styles.imagesContainer}>
                <MiddleText
                  style={styles.photosText}
                  left
                  size={2}
                  text={'Photos'}
                />
                {imageLoader ? (
                  <Loader loading={imageLoader} />
                ) : (
                  <FlatList
                    showsHorizontalScrollIndicator={false}
                    data={data}
                    style={styles?.flatList}
                    keyExtractor={keyExtractor}
                    renderItem={renderItem}
                    numColumns={4}
                  />
                )}
              </View>
              <MiddleText
                left
                style={styles?.returnMiddleText}
                text={'Someone will reach out to you shortly after submitting'}
              />
              <Button
                title={'Submit Return Request'}
                disabled={imageLoader || !reason ? true : false}
                onPress={onReturnRequest}
                style={styles.returnButton}
              />
            </>
          ) : null}
        </ScrollView>
      </View>
    </View>
  ) : (
    <View style={styles.container}>
      <View style={styles?.mainView}>
        <Header
          style={styles?.titleStyle}
          titleStyle={styles?.textStyle}
          onBackPress={closeModal}
          {...(!isModal ? {translucent: true} : null)}
          title={'Cancellation Request'}
          {...(!isModal ? {type: 'Vennde'} : {type: 'venddor'})}
          isNestedTitle={` `}
          isNestedTitleStyle={styles?.isNestedTitleStyle}
        />

        <ScrollView>
          <Loader fullScreen loading={returnTransaction?.loading} />
          {roleId === UserRole?.venddealler ? (
            <Text style={[styles.title]}>
              {capitalizeFirstLertter('Reason of cancelation request')}
            </Text>
          ) : null}
          <MultiLineTextInput
            heading={'Briefly tell us why you wish to cancel the order?'}
            headingStyle={styles?.headingStyle}
            containerStyle={styles.accessoriesContainer}
            textInputStyle={styles.multiLineTextInput}
            value={cancellationReq.current}
            editable={
              roleId === UserRole?.venddealler || roleId === UserRole?.venddor
                ? false
                : true
            }
            showLength={false}
            placeHolderText={'Please add Reason of the Cancellation.'}
            onChangeText={onAddCancellationReason}
          />

          {roleId === UserRole?.member ? (
            <>
              <MiddleText
                style={styles?.middleText}
                text={'Someone will reach out to you shortly after submitting'}
              />
              <GradientButton
                title={
                  agreement?.dealStatus === 3
                    ? 'Request Already Submitted'
                    : 'Submit'
                }
                loading={submitLoading}
                disabled={agreement?.dealStatus === 3 ? true : false}
                onPress={memberSubmitCancelOrder}
                style={styles.submitButton}
              />
            </>
          ) : (
            <>
              <MiddleText
                style={styles?.middleText}
                text={
                  'If you revert the approval,you will have to perform approval process again'
                }
              />

              <View style={styles?.buttonView}>
                <Button
                  title={'Revert the approval'}
                  loading={loader && selectedId?.current === 1}
                  onPress={() => muvologistSubmitOrder(1)}
                  style={styles.button}
                  titleStyle={styles.btnTitleStyle}
                />
                <Button
                  title={'Cancel Order'}
                  loading={loader && selectedId?.current === 2}
                  onPress={() => muvologistSubmitOrder(2)}
                  style={styles.cancelButton}
                  titleStyle={styles.btnTitleStyle}
                />
              </View>
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(100),
    backgroundColor: Colors?.primary,
    paddingHorizontal: responsiveFontSize(2),
  },
  subHeadingText: {
    paddingVertical: responsiveFontSize(4),
    color: Colors.white,
    fontSize: FONT_SIZE.large,
  },
  titleStyle: {
    backgroundColor: Colors?.primary,
  },
  returnButton: {...BORDERRADIUSNew},
  title: {
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.small,
    color: Colors.darkText,
    marginLeft: responsiveWidth(4),
    paddingVertical: responsiveFontSize(1),
  },
  imageCaptured: {
    height: responsiveFontSize(9),
    width: responsiveFontSize(9),
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: responsiveWidth(1),
    marginHorizontal: responsiveWidth(1),
    ...BORDERRADIUS,
  },
  flatList: {
    flex: 1,
  },
  imageOverlayButton: {
    marginVertical: responsiveWidth(1),
    marginHorizontal: responsiveWidth(0),

    height: responsiveFontSize(9),
    width: responsiveFontSize(9),
  },

  textStyle: {
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    paddingTop: IOS ? responsiveFontSize(3) : responsiveFontSize(4),
    alignSelf: 'center',
  },
  mainView: {
    width: responsiveWidth(95),
    alignSelf: 'center',

    flex: 1,
    paddingTop: responsiveFontSize(1),
  },
  mainViewReturnVehicle: {
    width: responsiveWidth(100),
    alignSelf: 'center',
    flex: 1,
    paddingTop: responsiveFontSize(0),
  },
  scrollContainer: {width: responsiveWidth(95), alignSelf: 'center'},

  isNestedTitleStyle: {
    alignSelf: 'center',
    textAlign: 'center',
    marginTop: responsiveFontSize(0.5),
    width: responsiveWidth(90),
    marginLeft: responsiveWidth(6),
  },
  vehicleStory: {
    alignItems: 'flex-start',
    paddingBottom: responsiveFontSize(10),
    paddingTop: responsiveFontSize(2),
  },
  multiLineTextInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingLeft: responsiveWidth(3),
    color: Colors.white,
    ...BORDERRADIUSNew,
  },
  accessoriesContainer: {
    marginBottom: responsiveFontSize(2),
  },
  headingStyle: {
    fontSize: FONT_SIZE.medium,
    marginTop: responsiveFontSize(4),
    textTransform: 'none',
  },
  middleText: {
    fontSize: FONT_SIZE.small,
    textTransform: 'none',
    padding: 0,
  },
  returnMiddleText: {
    fontSize: FONT_SIZE.small,
    textTransform: 'none',
    paddingTop: responsiveFontSize(5),
  },
  buttonView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: responsiveWidth(90),
  },
  button: {
    flex: 1,
    marginHorizontal: responsiveWidth(3),
  },
  cancelButton: {
    flex: 1,
    backgroundColor: Colors?.favorite,
  },
  imagesContainer: {
    height: responsiveHeight(45),
    width: responsiveWidth(95),
    alignSelf: 'center',
    paddingVertical: responsiveWidth(20),
  },
  photosText: {
    marginLeft: '1%',
  },
  headingText: {marginLeft: '1%', fontWeight: 'bold'},
  submitButton: {
    padding: responsiveWidth(3),
    minWidth: responsiveWidth(30),
    width: '90%',
    alignSelf: 'center',
  },
  textInput: {
    color: Colors.white,
    borderBottomColor: Colors.greyText,
    borderBottomWidth: responsiveHeight(0.1),
  },
  btnTitleStyle: {
    fontSize: FONT_SIZE.small,
  },
  iconStyle: {
    // paddingVertical: 0,
    paddingRight: responsiveWidth(5),

  },
  whenValueExists: {borderBottomColor: Colors.NewPrimaryColor},
});

export default CancelOrderRequest;
