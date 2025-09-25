import React, {useCallback, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, Image, Rating} from '../../../Components';
import {currentDate, DateMonthAndYear, FONT_SIZE} from '../../../Constants';
import {UserData} from '../../../Models/UserData';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUSNew} from '../../../Themes/Helpers';

export interface Props {
  onPress(item): void;
  item: any;
  user: UserData;
  selected?: any;
}
const ReviewsCard: React.FC<Props> = ({item, onPress, user, selected}) => {
  const [showMore, setshowMore] = useState(false);
  const [textShown, setTextShown] = useState(false);
  const onShowMorePress = () => {
    setTextShown(!textShown);
  };

  const onTextLayout = useCallback((e) => {
    setshowMore(e.nativeEvent.lines.length > 2); //to check the text is more than 4 lines or not
  }, []);

  const OnpressForItem = () => {
    onPress(item);
  };
  return (
    // <AnimatedComponent>
    <TouchableOpacity onPress={OnpressForItem} style={styles.container}>
      <View style={styles.upperView}>
        {selected === 0 && item?.userTo?.imageUrl ? (
          <Image
            style={styles?.cardImage}
            circular
            placeHolderType={'User'}
            size={responsiveFontSize(6)}
            source={{
              uri: item?.userTo?.imageUrl ? item?.userTo?.imageUrl : '',
            }}
          />
        ) : selected === 1 && item?.userFrom?.imageUrl ? (
          <Image
            style={styles?.cardImage}
            circular
            placeHolderType={'User'}
            size={responsiveFontSize(6)}
            source={{
              uri: item?.userFrom?.imageUrl ? item?.userFrom?.imageUrl : '',
            }}
          />
        ) : (
          <Image
            style={styles?.cardImage}
            circular
            size={responsiveFontSize(6)}
            source={{uri: item?.user?.imageUrl ? item?.user?.imageUrl : ''}}
            placeHolderType={'User'}
          />
        )}
        <View style={styles.nameRatingWrapper}>
          {selected === 0 && item?.userTo?.firstName ? (
            <Text style={styles.muverName}>
              {item?.userTo?.firstName + ' ' + item?.userTo?.lastName}
            </Text>
          ) : item?.userFrom?.firstName ? (
            <Text style={styles.muverName}>
              {item?.userFrom?.firstName + ' ' + item?.userFrom?.lastName}
            </Text>
          ) : null}
        </View>

        <Text style={styles.date}>
          {DateMonthAndYear(currentDate(item?.updatedDate))}
        </Text>
      </View>

      <Text
        onTextLayout={onTextLayout}
        numberOfLines={textShown ? undefined : 2}
        style={styles.message}>
        {item?.comments}
      </Text>
      <View style={styles.viewOfShowMore}>
        <Rating
          size={responsiveFontSize(1)}
          rating={item?.rating}
          type={'Rate'}
          disabled
          color={Colors.white}
          ratingStyle={styles?.ratingStyle}
        />
        {showMore && (
          <Button
            style={styles.cardViewProfileButton}
            onPress={onShowMorePress}
            titleStyle={styles.cardViewProfileButtonText}
            title={[textShown ? 'View less' : 'View more']}
          />
        )}
      </View>
    </TouchableOpacity>
    // </AnimatedComponent>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: '94%',
    backgroundColor: 'rgba(244,244,244,0.03)',
    marginBottom: '3%',
    paddingHorizontal: '4%',
    alignSelf: 'center',
    minHeight: responsiveHeight(20),
    paddingVertical: responsiveHeight(2),
    ...BORDERRADIUSNew,
  },
  upperView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '96%',
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingVertical: '2%',
  },
  dotSyle: {
    color: Colors.white,
    bottom: responsiveHeight(0.2),
    paddingRight: responsiveWidth(0.3),
  },
  upperViewLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nameRatingWrapper: {
    paddingLeft: '2%',
    width: responsiveWidth(40),
  },
  muverName: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
  },
  viewOfShowMore: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: responsiveWidth(3),
    width: '96%',
  },
  cardImage: {
    height: '100%',
    width: '100%',
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors?.gray,
    borderColor: Colors?.grey,
  },

  date: {
    color: Colors.white,
    fontSize: FONT_SIZE?.small,
    fontFamily: Fonts.regular,
    width: responsiveWidth(25),
    textAlign: 'right',
  },
  message: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    marginLeft: responsiveWidth(3),
    lineHeight: responsiveHeight(2.5),
    paddingVertical: responsiveHeight(1.2),
  },
  cardViewProfileButton: {
    backgroundColor: Colors?.transparent,
    height: responsiveHeight(4),
    justifyContent: 'flex-end',
    paddingBottom: responsiveHeight(1),
    paddingRight: responsiveWidth(1.5),
  },
  cardViewProfileButtonText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.7),
    textTransform: 'none',
    paddingTop: responsiveHeight(1),
    textAlign: 'right',
  },
  ratingStyle: {
    marginHorizontal: responsiveWidth(0.6),
  },
});

export default ReviewsCard;
