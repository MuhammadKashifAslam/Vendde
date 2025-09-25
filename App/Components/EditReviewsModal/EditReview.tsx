import React, {useEffect, useRef, useState} from 'react';
import {
  BackHandler,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput as ReactNativeTextInput,
  View,
} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import {
  AddButton,
  AvoideKeyBoard,
  ConfirmationModel,
  GradientButton,
  Header,
  Image,
  MiddleText,
  Modal,
  Rating,
  VenddorContactButton,
} from '..';
import {
  currentDate,
  dateFormat,
  FONT_SIZE,
  IOS,
  navigation,
  PlaceHolders,
} from '../../Constants';
import {MuverActions} from '../../Constants/ActionNames';
import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
import {getImage} from '../../Libraries';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {simpleImageUpload} from '../../Sagas/UserSaga';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../Themes/Helpers';
import {getImageNameFromUri, onCall} from '../../Utilities';
import Loader from '../Loader/Loader';

export interface Props {
  closeModal?(): void;
  item?: any;
  onChangeData?(item: any): void;
  onSaveChanges?(value: any): void;
  type?: any;
  from?: any;
  userRole?: any;
  selected?: any;
  isNameSeperate?: any;
  onBackHandler?(value: any): void;
  isBackButtonPressed?: any;
  onChangeStateBackHandler?(): void;
}

const EditReview: React.FC<Props> = ({
  closeModal,
  item,
  onChangeData,
  onSaveChanges,
  type,
  from,
  userRole,
  selected,
  isNameSeperate,
  onBackHandler,
  isBackButtonPressed,
  onChangeStateBackHandler,
}) => {
  const safeAreaStyle = useSafeAreaStyle({
    paddingTop: IOS ? useSafeAreaInsets().top : 0,
  });
  const isEditReviews = useSelector(
    (state: IState) => state.MuverReview.isEditReviews
  );
  const user = useSelector((state: IState) => state.user.user);
  const [editable, seteditable]: any = useState(false);
  const [rating, setRating]: any = useState('');
  const [comment, setComments]: any = useState(item?.comments);
  const [modalVisible, setmodalVisible] = useState(false);
  const isChange = useRef(false);
  const [indexValue, setIndex]: any = useState(0);
  const [data, setdata]: any = useState([{addButton: true}]);
  const disableCapture = useRef(false);
  const [imageLoader, setImageLoader]: any = useState(false);
  const [VenddorbuttonList, setVenddorbuttonList] = useState([]);
  const imageList = useRef({
    imageUrl2: '',
    imageUrl3: '',
    imageUrl4: '',
    imageUrl5: '',
  });
  useEffect(() => {
    if (
      from === ROUTE?.ProfileInfo ||
      from === ROUTE?.MUVERDETAILS ||
      from === ROUTE?.MUVERPIPELINE ||
      from === ROUTE?.CHATROOM
    ) {
      seteditable(!editable);
    }
  }, []);

  useEffect(() => {
    let list = [];

    if (selected !== 1) {
      list = [
        {
          id: 0,
          title: 'Call',
          onPress: () => onCall(user?.connectedMuver?.cellNumber),
        },
        {
          id: 1,
          title: 'Message',
          onPress: onPressChat,
          disable: false,
        },

        from !== ROUTE?.ProfileInfo &&
          from !== ROUTE?.MUVERDETAILS &&
          from !== ROUTE?.MUVERPIPELINE &&
          from !== ROUTE?.CHATROOM &&
          selected !== 1 && {
            id: 3,
            title: 'Edit review',
            onPress: onPressEditAble,
          },
      ];
      setVenddorbuttonList(list);
    }
  }, []);

  useEffect(() => {
    if (isChange?.current && isBackButtonPressed) {
      setmodalVisible(true);
    } else if (isBackButtonPressed) {
      closeModal();
    }
  }, [isBackButtonPressed]);

  const onPressEditAble = () => {
    seteditable(!editable);
  };
  const onPressNo = () => {
    setmodalVisible(false);
    onChangeStateBackHandler && onChangeStateBackHandler();
  };

  const onSave = () => {
    onSaveChanges(isChange.current);
    setdata([{addButton: true}]);
  };
  useEffect(() => {
    if (selected !== 1) {
      let data2 = {
        UserToId:
          from === ROUTE?.ProfileInfo || from === ROUTE.CHATROOM
            ? item?.userId
            : item?.userToId,
        Comments: item?.comments,
        rating: item?.rating,
        reviewId: item?.reviewId ? item?.reviewId : 0,
        userFromId: user?.userId,
        createdDate: item?.createdDate,
        updatedDate: item?.updatedDate,
        imageUrl2: item?.imageUrl2,
        imageUrl3: item?.imageUrl3,
        imageUrl4: item?.imageUrl4,
        imageUrl5: item?.imageUrl5,
      };
      onChangeData(data2);
    }
  }, []);

  useEffect(() => {
    setRating(item?.rating);
    setComments(item?.comments);
    let val1 = false;
    let newList = [{addButton: true}];
    if (item?.imageUrl2) {
      let value = {
        image: item?.imageUrl2,
      };
      newList.splice(0, 0, value);
      val1 = true;
    }
    if (item?.imageUrl3) {
      let value2 = {
        image: item?.imageUrl3,
      };
      newList.splice(!item?.imageUrl2 ? 0 : 1, 0, value2);
      val1 = true;
    }
    if (item?.imageUrl4) {
      let value3 = {
        image: item?.imageUrl4,
      };
      newList.splice(!item?.imageUrl3 ? 1 : 2, 0, value3);
      val1 = true;
    }
    if (item?.imageUrl5) {
      let value4 = {
        image: item?.imageUrl5,
      };
      newList.splice(
        !item?.imageUrl4 ? 2 : !item?.imageUrl3 ? 2 : 3,
        0,
        value4
      );
      val1 = true;
    }
    if (val1) {
      setdata([...newList]);
      val1 = false;
    } else {
      setdata([{addButton: true}]);
      val1 = false;
    }
    (imageList.current.imageUrl2 = item?.imageUrl2),
      (imageList.current.imageUrl3 = item?.imageUrl3),
      (imageList.current.imageUrl4 = item?.imageUrl4),
      (imageList.current.imageUrl5 = item?.imageUrl5);
  }, [isEditReviews]);

  const GiveReview = (text) => {
    isChange.current = true;
    setComments(text);
    let data = {
      Comments: text,
    };
    onChangeData(data);
  };
  const getImageFromPhone = async () => {
    const imageResponse = await getImage();
    imageResponse.success ? setImageLoader(true) : null;
    isChange.current = true;
    if (imageResponse.success) {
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
          name: `${image.name}.${image.type}`,
          type: `image/${image.type}`,
        };
        body.append('files', newFile);

        const response = await simpleImageUpload(body);

        if (response) {
          if (!imageList?.current?.imageUrl2) {
            imageList.current.imageUrl2 = response?.result;
            let data = {
              imageUrl2: imageList.current.imageUrl2,
            };
            onChangeData(data);
            setImageLoader(false);
          } else if (!imageList?.current?.imageUrl3) {
            imageList.current.imageUrl3 = response?.result;
            let data = {
              imageUrl3: imageList.current.imageUrl3,
            };
            onChangeData(data);

            setImageLoader(false);
          } else if (!imageList?.current?.imageUrl4) {
            imageList.current.imageUrl4 = response?.result;
            let data = {
              imageUrl4: imageList.current.imageUrl4,
            };
            onChangeData(data);
            setImageLoader(false);
          } else if (!imageList?.current?.imageUrl5) {
            imageList.current.imageUrl5 = response?.result;
            let data = {
              imageUrl5: imageList.current.imageUrl5,
            };
            onChangeData(data);
            setImageLoader(false);
          } else {
            setImageLoader(false);
            return;
          }
        }
      }
    }
  };
  const onChangeComment = (text) => {
    isChange.current = true;
    setRating(text);
    let data = {
      rating: text,
    };
    onChangeData(data);
  };

  const renderItem = ({item, index}) => {
    setIndex(index);
    return item?.addButton && index < 4 && selected !== 1 ? (
      <AddButton
        disable={disableCapture.current ? true : !editable ? true : false}
        containerStyle={styles.imageOverlayButton}
        onPress={getImageFromPhone}
      />
    ) : (
      <View>
        {index < 4 ? (
          <Image
            loaderType="ActivityIndicator"
            style={item?.image ? styles.imageCaptured : styles.imageOverlay}
            source={{uri: item?.image ? item?.image : ''}}
            resizeMode={'cover'}
          />
        ) : null}
      </View>
    );
  };
  const onLeavePage = () => {
    setdata([{addButton: true}]);
    closeModal();
    onChangeStateBackHandler && onChangeStateBackHandler();
  };

  const onPressChat = () => {
    let newData;
    if (isNameSeperate) {
      var firstName = item?.name?.split(' ').slice(0, -1).join(' ');
      var lastName = item?.name?.split(' ').slice(-1).join(' ');
      newData = {
        ...item,
        firstName: firstName?.replace(/^\s+|\s+$/g, '') || item?.firstName,
        lastName: lastName?.replace(/^\s+|\s+$/g, '') || item?.lastName,
      };
    }
    navigation.navigate(ROUTE.CHATROOM, {
      item: isNameSeperate
        ? newData
        : selected === 0
        ? item?.userTo
        : item?.userFrom || item,
    });
    closeModal();
  };
  const onCloseModal = () => {
    if (isChange?.current) {
      setmodalVisible(true);
    } else {
      setdata([{addButton: true}]);
      closeModal();
    }
  };
  const keyExtractor = (item, index) => index.toString();
  return (
    <View style={[styles.container, safeAreaStyle]}>
      <View style={styles.header}>
        <Header
          style={styles?.headerStyle}
          translucent
          onBackPress={onCloseModal}
          ScrollView
          type={'Setting_Header'}
        />

        <Text style={styles.date}>
          {from === ROUTE?.ProfileInfo ||
          from === ROUTE?.MUVERDETAILS ||
          from === ROUTE?.MUVERPIPELINE
            ? dateFormat(currentDate())
            : dateFormat(item?.updatedDate)}
        </Text>
      </View>

      <AvoideKeyBoard>
        <ScrollView
          contentContainerStyle={LISTPADDINGBOTTOM}
          keyboardShouldPersistTaps={'handled'}>
          <View style={styles.dataWrapper}>
            {selected === 0 && item?.userTo?.imageUrl ? (
              <Image
                style={styles?.personImage}
                circular
                size={responsiveFontSize(15)}
                source={{
                  uri: item?.userTo?.imageUrl ? item?.userTo?.imageUrl : '',
                }}
                placeHolderType={'User'}
              />
            ) : item?.venddorThumbnail ? (
              <Image
                style={styles?.personImage}
                circular
                size={responsiveFontSize(15)}
                source={{uri: item?.venddorThumbnail}}
                placeHolderType={'User'}
              />
            ) : selected === 1 && item?.userFrom?.imageUrl ? (
              <Image
                placeHolderType={'User'}
                style={styles.personImage}
                circular
                size={responsiveFontSize(15)}
                source={{
                  uri: item?.userFrom?.imageUrl ? item?.userFrom?.imageUrl : '',
                }}
              />
            ) : item?.imageUrl ? (
              <View style={styles?.personImageView}>
                <Image
                  style={styles?.personImage}
                  circular
                  size={responsiveFontSize(15)}
                  source={{uri: item?.imageUrl ? item?.imageUrl : ''}}
                  placeHolderType={'User'}
                />
              </View>
            ) : (
              <Image
                placeHolderType={'User'}
                style={styles.personImage}
                circular
                size={responsiveFontSize(15)}
                source={{uri: item?.imageUrl ? item?.imageUrl : ''}}
              />
            )}

            {/* {__DEV__ ? (
              <Text numberOfLines={1} style={styles.textInput}>
                {item?.userId ? item?.userId + ' ' + 'UserId for dev' : ''}
              </Text>
            ) : null} */}

            {selected === 0 && item?.userTo?.firstName ? (
              <Text style={styles.name}>
                {item?.userTo?.firstName + ' ' + item?.userTo?.lastName}
              </Text>
            ) : item?.venddorName ? (
              <Text style={styles.name}>{item?.venddorName}</Text>
            ) : selected === 1 && item?.userFrom?.firstName ? (
              <Text style={styles.name}>
                {item?.userFrom?.firstName + ' ' + item?.userFrom?.lastName}
              </Text>
            ) : item?.name ? (
              <Text style={styles.name}>{item?.name}</Text>
            ) : (
              <Text style={styles.name}>
                {item?.firstName + ' ' + item?.lastName}
              </Text>
            )}
            <View style={styles.buttonView}>
              <VenddorContactButton
                isLeaveAReviewShow={true}
                From={ROUTE?.ASSOCIATEDMEMBERDETAIL}
                data={VenddorbuttonList}
                descriptionStyle={styles?.leavAReviewStyle}
                containerStyle={styles?.containerStyles}
                customButtonStyle={styles?.customButtonStyle}
                customTextStyle={styles?.customTextStyle}
              />
            </View>
            <View style={styles.row}>
              <Rating
                size={responsiveHeight(3.5)}
                disabled={!editable}
                rating={rating || (from !== ROUTE.CHATROOM && item?.rating)}
                type={'Rate'}
                color={Colors.white}
                onRate={onChangeComment}
                ratingStyle={styles?.ratingStyle}
              />
            </View>

            <ReactNativeTextInput
              editable={editable}
              maxLength={500}
              multiline={true}
              style={[
                selected === 1
                  ? styles?.receivedReview
                  : editable
                  ? styles.editableTextInput
                  : null,
                selected !== 1 && styles.vehicleStoryStyle,
              ]}
              keyboardType={'default'}
              placeholder={PlaceHolders?.review}
              onChangeText={GiveReview}
              value={comment}
              placeholderTextColor={Colors.placeHolder}
            />

            <View style={styles.imagesContainer}>
              <MiddleText
                style={styles.photosText}
                left
                size={2.5}
                isBold
                text={'Photos'}
              />
              {imageLoader ? (
                <Loader loading={imageLoader} />
              ) : (
                <FlatList
                  showsHorizontalScrollIndicator={false}
                  data={data}
                  numColumns={4}
                  keyExtractor={keyExtractor}
                  renderItem={renderItem}
                />
              )}
            </View>
            {from !== ROUTE?.ProfileInfo &&
            from !== ROUTE?.MUVERDETAILS &&
            from !== ROUTE?.MUVERPIPELINE &&
            editable ? (
              <GradientButton
                onPress={onSave}
                title={'Save changes'}
                titleStyle={styles.buttonTitleStyle}
                style={[
                  comment && rating
                    ? styles.saveButton
                    : styles.changeAbleButton,
                ]}
              />
            ) : from === ROUTE?.ProfileInfo ||
              from === ROUTE?.MUVERPIPELINE ||
              from === ROUTE?.MUVERDETAILS ? (
              <GradientButton
                disabled={!comment && !rating}
                onPress={onSave}
                title={'Submit'}
                titleStyle={styles.buttonTitleStyle}
                style={[
                  comment && rating
                    ? styles.saveButton
                    : styles.changeAbleButton,
                ]}
              />
            ) : null}
          </View>
        </ScrollView>
      </AvoideKeyBoard>
      <Modal closeModal={onPressNo} visible={modalVisible}>
        <ConfirmationModel
          type={'Leave this page?'}
          closeModal={onPressNo}
          data={'Leaving this page will cancel your changes.'}
          OkPressed={onLeavePage}
        />
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
    width: responsiveWidth(100),
  },
  personImageView: {
    height: responsiveHeight(14),
    width: responsiveHeight(14),
    borderRadius: responsiveHeight(14) / 2,
  },
  personImage: {
    height: '100%',
    width: '100%',
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors?.gray,
    borderColor: Colors?.grey,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: '5%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: responsiveHeight(4),
    paddingVertical: '3%',
  },
  ratingStyle: {
    marginHorizontal: responsiveFontSize(1.5),
  },

  dataWrapper: {
    alignSelf: 'center',
    width: '90%',
    alignItems: 'center',
    paddingHorizontal: '2%',
  },
  name: {
    color: Colors.white,
    fontSize: FONT_SIZE?.large,
    fontFamily: Fonts.bold,
    paddingVertical: responsiveHeight(1),
    marginTop: responsiveHeight(4),
  },
  buttonView: {
    width: responsiveWidth(96),
    alignSelf: 'center',
  },
  date: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.regular,
    textAlign: 'auto',
  },
  textInput: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    ...BORDERRADIUSNew,
    marginTop: responsiveHeight(2),
    color: Colors?.white,
  },

  saveButton: {
    backgroundColor: Colors.primaryButton,
    marginTop: '20%',
    alignSelf: 'center',
    width: responsiveWidth(95),
  },
  changeAbleButton: {
    backgroundColor: '#262626',
    marginTop: '20%',
    alignSelf: 'center',
    width: responsiveWidth(95),
  },
  buttonTitleStyle: {
    paddingVertical: responsiveHeight(2),
  },
  imagesContainer: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    paddingLeft: responsiveWidth(3),
  },
  photosText: {
    // marginLeft: '1%',
    marginTop: responsiveHeight(1.5),
    marginBottom: responsiveHeight(2.3),
  },
  leavAReviewStyle: {
    backgroundColor: Colors?.transparent,
    width: responsiveWidth(94),
    height: responsiveHeight(6),
    alignSelf: 'center',
  },
  customButtonStyle: {
    height: responsiveHeight(5.9),
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  customTextStyle: {
    textTransform: 'none',
  },
  imageOverlayButton: {
    marginVertical: responsiveWidth(1),
    marginHorizontal: responsiveWidth(1),
    height: responsiveFontSize(8.5),
    backgroundColor: Colors?.newNotSelectedPrimary,
    width: responsiveFontSize(8.5),
    justifyContent: 'center',
    alignItems: 'center',
    ...BORDERRADIUS,
    // ...ELEVATION,
  },
  imageOverlay: {
    alignSelf: 'center',
    height: '100%',
    width: '95%',
  },

  photestextStyle: {
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.regular,
    color: Colors?.white,
    paddingLeft: responsiveWidth(1),
  },

  imageCaptured: {
    height: responsiveFontSize(8.5),
    width: responsiveFontSize(8.5),
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: responsiveWidth(1),
    marginHorizontal: responsiveWidth(1),
    ...BORDERRADIUS,
  },
  editableTextInput: {
    backgroundColor: Colors.newNotSelectedPrimary,
    ...BORDERRADIUSNew,
    paddingTop: '4%',
    paddingBottom: '2%',
  },
  headerStyle: {
    backgroundColor: Colors?.transparent,
    paddingTop: 0,
    height: responsiveHeight(6),
    width: responsiveWidth(30),
  },
  containerStyles: {
    paddingHorizontal: responsiveWidth(0),
  },
  vehicleStoryStyle: {
    width: responsiveWidth(92),
    paddingLeft: responsiveWidth(3.5),
    paddingHorizontal: responsiveWidth(2),
    marginBottom: responsiveHeight(2),
    marginTop: responsiveHeight(0.5),
    paddingTop: responsiveHeight(2.5),
    paddingBottom: responsiveHeight(2.5),
    color: Colors?.white,
  },
  receivedReview: {
    backgroundColor: Colors?.transparent,
    paddingHorizontal: responsiveWidth(4),
    width: responsiveWidth(92),
    color: Colors?.white,
    fontFamily: Fonts?.regular,
    paddingTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(2),
    marginBottom: responsiveHeight(2),
  },
});

export default EditReview;
