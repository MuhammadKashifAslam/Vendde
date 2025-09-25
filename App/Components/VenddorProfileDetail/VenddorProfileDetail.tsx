import React, {useEffect, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Image,
  Loader,
  ReviewsLoader,
  TextInput,
  VenddorContactButton,
  VenddorDescription,
} from '../../Components';
import {FONT_SIZE, newDateFormat} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {
  Chat,
  home,
  joinedIcon,
  languageSpeech,
  Phone,
  RatingStar,
  shieldLicenseSell,
} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {onCall} from '../../Utilities';
interface Props {
  data: any;
  isModal?: any;
  onTextMuver(): void;
  VenddorbuttonList: any;
  From?: any;
  descriptionStyle?: StyleProp<ViewStyle>;
  disabled: any;
  isLeaveAReviewShow: boolean;
  style?: StyleProp<ViewStyle>;
  onFindMuverPress(): void;
}

const VenddorProfileDetail: React.FC<Props> = ({
  data,
  isModal,
  onTextMuver,
  VenddorbuttonList,
  From,
  descriptionStyle,
  disabled,
  isLeaveAReviewShow,
  style,
  onFindMuverPress,
}) => {
  const removeConnectedVender = useSelector(
    (state: IState) => state?.user?.removeConnectedVender
  );
  const connectMuver = useSelector(
    (state: IState) => state?.user?.connectMuver
  );
  const recentReviews = useSelector(
    (state: IState) => state.MuverReview.recentReviews
  );
  const getVenddorsDetail = useSelector(
    (state: IState) => state?.user?.getVenddorsDetail
  );
  const addEditReviews = useSelector(
    (state: IState) => state.MuverReview.addEditReviews
  );
  const isConnectedVenddor = useSelector(
    (state: IState) => state?.user?.isConnectedVenddor
  );
  const getAssociatedMember = useSelector(
    (state: IState) => state?.user?.getAssociatedMember
  );
  const user = useSelector((state: IState) => state.user.user);
  const [venddorDetail, setVenddorDetail] = useState([]);

  const dispatch = useDispatch();

  const clearData = () => {
    if (
      user?.connectedMuver?.userId === getVenddorsDetail?.data?.userId &&
      descriptionStyle
    ) {
      dispatch(UserActions.isConnectedVenddor(getVenddorsDetail?.data));
    }
    dispatch(UserActions.getVenddorsDetailSuccess(null));
    // dispatch(UserActions.getAssociatedMemberSuccess(null));
    setVenddorDetail([]);
  };

  useEffect(() => {
    if (getVenddorsDetail?.data) {
      if (From === ROUTE?.ProfileInfo) {
        setVenddorDetail(isConnectedVenddor?.data);
      } else {
        setVenddorDetail(getVenddorsDetail?.data);
      }
    }
  }, [getVenddorsDetail?.data, isConnectedVenddor?.data]);

  useEffect(() => {
    if (getVenddorsDetail?.data) {
      if (
        (user?.connectedMuver?.userId || getAssociatedMember?.data?.userId) ===
          getVenddorsDetail?.data?.userId &&
        descriptionStyle
      ) {
        dispatch(UserActions.isConnectedVenddor(getVenddorsDetail?.data));
      }
    }
  }, [getVenddorsDetail?.data]);

  useEffect(() => {
    if (data?.userName) {
      dispatch(UserActions.getVenddorsDetailRequest(data?.userName));
    }
    return clearData;
  }, [data]);

  const getRating = () => {
    let rating =
      venddorDetail?.averageRating ||
      data?.averageRating ||
      data?.connectedMuverRating ||
      data?.rating ||
      0;
    if (rating || venddorDetail?.reviewsCount >= 0) {
      rating = Math.round(rating || venddorDetail?.averageRating).toFixed(1);
      rating =
        rating +
        ` ${
          venddorDetail?.reviewsCount >= 0
            ? `(${
                venddorDetail?.reviewsCount ? venddorDetail?.reviewsCount : 0
              } Reviews)`
            : `(${
                recentReviews?.data?.length ? recentReviews?.data?.length : 0
              } Reviews)`
        }`;
    } else {
      rating = 'N/A';
    }

    return rating;
  };
  const actionButton = (Icon, onPress) => {
    return (
      <TouchableOpacity style={styles.actionButton} onPress={onPress}>
        <Icon
          height={responsiveFontSize(3)}
          width={responsiveFontSize(3)}
          fill={Colors.white}
        />
      </TouchableOpacity>
    );
  };

  const getChecked = () => {
    return recentReviews?.loading || getVenddorsDetail?.loading;
  };

  return (
    <View style={[style]}>
      <TouchableOpacity
        disabled={disabled || From !== ROUTE?.ProfileInfo}
        style={styles.muverCard}
        onPress={From === ROUTE?.ProfileInfo ? onFindMuverPress : () => {}}>
        <Image
          style={styles?.cardImage}
          circular
          size={responsiveFontSize(14)}
          source={{
            uri: venddorDetail?.profileImage
              ? venddorDetail?.profileImage?.url
              : data?.imageUrl
              ? data?.imageUrl
              : data?.venddorThumbnail
              ? data?.venddorThumbnail
              : '',
          }}
          placeHolderType={'User'}
        />
        <Text style={styles.muverName}>
          {venddorDetail?.name
            ? venddorDetail?.name
            : data?.venddorName
            ? data?.venddorName
            : data?.firstName
            ? data?.firstName + ' ' + data?.lastName
            : ''}
        </Text>
        {__DEV__ ? (
          <Text numberOfLines={1} style={styles.textInput}>
            {data?.userId ? data?.userId + ' ' + 'UserId for dev' : ''}
          </Text>
        ) : null}
      </TouchableOpacity>

      {removeConnectedVender?.loading ||
      addEditReviews?.loading ||
      connectMuver?.loading ? (
        <Loader
          loading={
            addEditReviews?.loading ||
            removeConnectedVender?.loading ||
            connectMuver?.loading
          }
        />
      ) : isModal ? (
        <VenddorContactButton
          isLeaveAReviewShow={isLeaveAReviewShow}
          disabled={disabled}
          From={From}
          data={VenddorbuttonList}
          descriptionStyle={descriptionStyle}
        />
      ) : (
        <>
          <View style={styles.actionWrapper}>
            {actionButton(Phone, () => onCall(data?.cellNumber))}
            {actionButton(Chat, onTextMuver)}
          </View>
        </>
      )}
      {getChecked() ? (
        <ReviewsLoader
          Length={6}
          type={'VenddorDetails'}
          // containerStyle={styles.containerStyle}
        />
      ) : (
        <View style={[styles?.venddorDescriptionView]}>
          <VenddorDescription Icon={RatingStar} title={getRating()} />
          <VenddorDescription
            Icon={home}
            title={
              venddorDetail?.addressLine1
                ? venddorDetail?.addressLine1
                : data?.address?.city ||
                  data?.address !== null ||
                  data?.userAddress?.city ||
                  data?.state
                ? `Based In ${
                    data?.state
                      ? ' ' + data?.state
                      : data?.address?.city
                      ? ' ' +
                        data?.address?.city +
                        ' ' +
                        data?.address?.province
                      : data?.userAddress?.city
                      ? ' ' +
                        ' ' +
                        data?.userAddress?.city +
                        ' ' +
                        data?.userAddress?.province
                      : ' ' + data?.address
                  }`
                : null
            }
          />
          <VenddorDescription
            Icon={shieldLicenseSell}
            title={`Licensed to sell since ${newDateFormat(
              data?.licenseEarnedDate
            )}`}
          />
          <VenddorDescription
            Icon={joinedIcon}
            title={`Joined Vendde in ${newDateFormat(data?.createdDate)}`}
          />
          <VenddorDescription
            Icon={languageSpeech}
            title={`Speaks ${
              getVenddorsDetail?.data || isConnectedVenddor?.data
                ? venddorDetail?.languages
                  ? venddorDetail?.languages
                  : 'N/A'
                : 'N/A'
            }`}
          />
        </View>
      )}
      {From === ROUTE?.MUVERDETAILS &&
      venddorDetail?.interests &&
      venddorDetail?.interests?.length ? (
        <View style={styles?.venddorExperience}>
          {venddorDetail?.interests?.map((item, index) => {
            return (
              <TextInput
                disabled={true}
                titleStyle={styles?.titleStyleSKills}
                title={item?.label}
                value={item?.description}
                style={styles.textInputView}
              />
            );
          })}
        </View>
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  muverCard: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '5%',
    paddingHorizontal: responsiveWidth(5),
  },
  cardImage: {
    height: '100%',
    width: '100%',
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors?.gray,
    borderColor: Colors?.grey,
  },
  muverName: {
    fontSize: responsiveFontSize(3),
    color: Colors?.darkText,
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(3),
  },
  titleStyleSKills: {
    fontSize: FONT_SIZE.x1Large,
    color: Colors?.white,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    paddingVertical: responsiveHeight(0.4),
  },
  textInput: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
    color: Colors.white,
  },
  actionButton: {
    backgroundColor: Colors.primaryButton,
    height: responsiveHeight(7),
    width: '95%',
    ...BORDERRADIUS,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: responsiveHeight(1),
  },
  actionWrapper: {
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: '5%',
  },
  venddorDescriptionView: {
    marginTop: responsiveHeight(6),
    paddingHorizontal: responsiveWidth(5),
  },
  venddorExperience: {
    marginTop: responsiveHeight(6),
    paddingHorizontal: responsiveWidth(5),
  },
  textInputView: {
    width: responsiveWidth(90),
    paddingLeft: 0,
    paddingTop: responsiveHeight(1),
    lineHeight: responsiveHeight(2.5),
    height: responsiveHeight(7),
    bottom: responsiveHeight(1),
    justifyContent: 'flex-start',
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.light,
  },
});

export default VenddorProfileDetail;
