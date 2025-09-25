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
import {FONT_SIZE, UserRole} from '../../Constants';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {useDispatch, useSelector} from 'react-redux';
import Loader from '../Loader/Loader';
export interface Props {
  data?: any;
  type?: string;
  style?: StyleProp<ViewStyle>;
  user?: any;
  descriptionStyle?: StyleProp<ViewStyle>;
  From?: any;
  disabled?: any;
  isLeaveAReviewShow?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  customButtonStyle?: StyleProp<ViewStyle>;
  customTextStyle?: StyleProp<ViewStyle>;
}

const VenddorContactButton: React.FC<Props> = ({
  data,
  user,
  descriptionStyle,
  From,
  disabled,
  isLeaveAReviewShow,
  containerStyle,
  customButtonStyle,
  customTextStyle,
}) => {
  const [leaveAReview, setLeaveAReview] = useState(null);
  const [contactInfo, setContactInfo] = useState();
  const isEditReviews = useSelector(
    (state: IState) => state.MuverReview.isEditReviews
  );
  const addEditReviews = useSelector(
    (state: IState) => state.MuverReview.addEditReviews
  );

  useEffect(() => {
    if (data && data?.length) {
      let find = data.filter((item, index) => {
        if (item?.id === 3) {
          data.slice(item);
          setLeaveAReview(item);
          return;
        }
        if (item?.id === 2) {
          if (!isLeaveAReviewShow) {
            data.slice(item);
            return;
          }
        } else {
          setLeaveAReview(null);
        }
        return item;
      });
      setContactInfo([...find]);
    } else {
      setLeaveAReview(null);
      setContactInfo([]);
    }
  }, [data]);

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        disabled={item?.disable || disabled}
        onPress={item?.onPress}
        style={[
          styles?.ButtonStyle,
          customButtonStyle,
          item?.disable && styles.disabledButtonOpacity,
        ]}>
        <Text style={styles?.textStyle}>{item?.title}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <View style={[styles.container, containerStyle]}>
        {contactInfo
          ? contactInfo?.map((item, index) => {
              return renderItem({item, index});
            })
          : null}
      </View>

      {isEditReviews?.loading || addEditReviews?.loading ? (
        <Loader loading={isEditReviews?.loading || addEditReviews?.loading} />
      ) : leaveAReview && isLeaveAReviewShow ? (
        <TouchableOpacity
          disabled={leaveAReview?.disable}
          onPress={leaveAReview?.onPress}
          style={[
            From === ROUTE?.MUVERDETAILS
              ? styles?.reviewStyle
              : descriptionStyle,
            styles?.ButtonStyle,
            customButtonStyle,

            leaveAReview?.disable && styles.disabledButtonOpacity,
          ]}>
          <Text style={[styles?.textStyle, customTextStyle]}>
            {leaveAReview?.title}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(2),
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: responsiveWidth(4),
  },
  ButtonStyle: {
    backgroundColor: Colors?.whiteWithLowOpacity,
    borderRadius: responsiveFontSize(1),
    borderColor: Colors?.tabbarColor,
    flex: 1,
    justifyContent: 'center',
    height: responsiveHeight(5),
    margin: responsiveWidth(0.8),
  },
  textStyle: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
    alignSelf: 'center',
    textAlign: 'center',
    color: Colors?.white,
    textTransform: 'capitalize',
  },
  reviewStyle: {
    flex: 0,
    width: responsiveWidth(90),
    alignSelf: 'center',
  },

  disabledButtonOpacity: {opacity: 0.4, backgroundColor: Colors.gray},
});

export default VenddorContactButton;
