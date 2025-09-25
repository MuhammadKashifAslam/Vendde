import React, {useCallback, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, Image, Rating} from '../../../Components';
import {
  DateMonthAndYear,
  FONT_SIZE,
  IOS,
  newDateFormat,
} from '../../../Constants';
import {Colors, Fonts} from '../../../Themes';

export interface Props {
  item?: any;
  showAllDetails?: any;
  commentStyle?: any;
  from?: any;
}
//
const ReviewRow: React.FC<Props> = ({
  item,
  showAllDetails,
  commentStyle,
  from,
}) => {
  const [textShown, setTextShown] = useState(false); //To show ur remaining Text
  const [lengthMore, setLengthMore] = useState(false);
  const onShowMorePress = () => {
    setTextShown(!textShown);
  };
  const onTextLayout = useCallback((e) => {
    setLengthMore(e.nativeEvent.lines.length > 2); //to check the text is more than 2 lines or not
  }, []);

  return (
    <View style={styles.container}>
      <View style={{flex: 0.5}}>
        <Image
          style={styles.cardImage}
          circular
          size={responsiveFontSize(5.5)}
          resizeMethod={'scale'}
          source={{uri: item?.reviewerImage ? item?.reviewerImage : ''}}
          placeHolderType={'User'}
        />
      </View>

      <View style={styles.detailsView}>
        <View style={styles.nameWrapper}>
          {item?.reviewerName ||
          item?.userFrom?.firstName ||
          item?.user?.firstName ? (
            item?.userFrom?.firstName || item?.reviewerName ? (
              <Text
                style={[styles.name, from === 'Previous' && styles?.nameStyle]}>
                {item?.reviewerName ||
                  item?.userFrom?.firstName + ' ' + item?.userFrom?.lastName}
              </Text>
            ) : (
              <Text
                style={[styles.name, from === 'Previous' && styles?.nameStyle]}>
                {item?.user?.firstName + ' ' + item?.user?.lastName}
              </Text>
            )
          ) : null}

          {showAllDetails && (
            <Text style={styles.date}>
              {DateMonthAndYear(item?.reviewDate)}
            </Text>
          )}
        </View>
        {/* {showAllDetails && (
          <Rating
            type={'Rate'}
            disabled
            rating={item?.rating}
            size={responsiveFontSize(0.7)}
            color={Colors.white}
          />
        )} */}

        <Text
          onPress={onShowMorePress}
          onTextLayout={onTextLayout}
          numberOfLines={textShown ? undefined : IOS ? 3 : 2}
          style={[styles.message, commentStyle]}>
          {item?.comments}
        </Text>

        {lengthMore && (
          <Button
            style={[
              styles.cardViewProfileButton,
              commentStyle && styles?.commentStyleChange,
            ]}
            onPress={onShowMorePress}
            titleStyle={styles.cardViewProfileButtonText}
            title={[textShown ? 'Read less' : 'Read more']}
          />
        )}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: responsiveHeight(1.5),
    paddingLeft: responsiveWidth(6),
    paddingVertical: responsiveHeight(2),
    backgroundColor: 'rgba(244, 244, 244, 0.05)',
    paddingHorizontal: responsiveWidth(5),
    borderRadius: responsiveFontSize(2),
  },

  nameWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveHeight(1),
    width: '100%',
    justifyContent: 'space-between',
  },

  detailsView: {
    marginLeft: '4%',
    flex: 3,
    alignItems: 'flex-start',
  },
  nameStyle: {
    width: responsiveWidth(60),
  },

  cardViewProfileButton: {
    backgroundColor: Colors?.transparent,
    marginLeft: -responsiveWidth(14),
    height: responsiveHeight(4),
  },
  commentStyleChange: {
    backgroundColor: Colors?.transparent,
    marginLeft: 0,
  },

  cardViewProfileButtonText: {
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.6),
    borderBottomWidth: responsiveFontSize(0.15),
    borderBottomColor: Colors.white,
    textTransform: 'none',
  },
  name: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
    paddingLeft: responsiveWidth(1.5),
    width: responsiveWidth(36),
  },
  date: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    flex: 0.95,
    textAlign: 'right',
  },
  cardImage: {},
  message: {
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.6),
    width: responsiveWidth(80),
    marginLeft: -responsiveWidth(14),
    marginTop: responsiveHeight(4),
  },
});

export default ReviewRow;
