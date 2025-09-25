import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';

export interface Props {
  Length?: Number;
  type?: any;
  containerStyle?: any;
  reviewStyle?: any;
}
// const ReviewsLoader = (props,length) => {
const ReviewsLoader: React.FC<Props> = ({
  Length,
  type,
  containerStyle,
  reviewStyle,
}) => {
  const renderItem = () => {
    return (
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        {type === 'History' ? (
          <View style={styles.historyMainViewofDetail}>
            <View style={styles.historyView} />
            <View style={styles.underScoreView} />
            <View style={styles.secondView} />
          </View>
        ) : type === 'payment' ? (
          <View style={styles.mainViewofDetail}>
            <View style={styles.paymenView} />
            <View style={styles.paymentValue} />
          </View>
        ) : type === 'VenddorDetails' ? (
          <View style={styles.venddorDetail}>
            <View style={styles.VendderDetal} />
          </View>
        ) : type === 'Listing' ? (
          <SkeletonPlaceholder.Item flexDirection="row" alignItems="center">
            <View style={styles.ListingView}>
              <View style={styles.ImagePlacHolder} />
              <View style={styles.secondViewOfListing}>
                <View style={styles.listingFirstText} />
                <View style={styles.priceOfListing} />
              </View>
              <View style={styles.subViewOfListing}>
                <View style={styles.TextOfListing} />
                <View style={styles.listingCircle} />
              </View>
            </View>
            <View style={styles.secondCardListing}>
              <View style={styles.ImagePlacHolder} />
              <View style={styles.subViewOfListing}>
                <View style={styles.listingFirstText} />
                <View style={styles.priceOfListing} />
              </View>

              <View style={styles.TextOfListing} />
            </View>
          </SkeletonPlaceholder.Item>
        ) : type === 'ProfileInfo' ? (
          <SkeletonPlaceholder.Item
            height={responsiveHeight(40)}
            width={responsiveWidth(70)}
            borderRadius={5}
            alignItems={'center'}
            alignSelf={'center'}
            margin={responsiveHeight(4)}>
            <SkeletonPlaceholder.Item
              width={responsiveWidth(50)}
              height={20}
              borderRadius={50}
              marginTop={responsiveHeight(5)}
            />

            <SkeletonPlaceholder.Item
              width={responsiveWidth(20)}
              height={responsiveHeight(10)}
              borderRadius={50}
              marginTop={responsiveHeight(1)}
            />
            <SkeletonPlaceholder.Item
              width={responsiveWidth(35)}
              height={20}
              borderRadius={50}
              marginTop={responsiveHeight(1)}
            />
            <SkeletonPlaceholder.Item
              width={responsiveWidth(50)}
              height={20}
              borderRadius={50}
              marginTop={responsiveHeight(1)}
            />
            <SkeletonPlaceholder.Item
              flexDirection={'row'}
              justifyContent={'space-between'}>
              <SkeletonPlaceholder.Item
                width={responsiveWidth(35)}
                height={responsiveHeight(4)}
                borderRadius={10}
                marginTop={responsiveHeight(1)}
              />
              <SkeletonPlaceholder.Item
                width={responsiveWidth(35)}
                height={responsiveHeight(4)}
                borderRadius={10}
                marginTop={responsiveHeight(1)}
                marginLeft={responsiveWidth(2)}
              />
            </SkeletonPlaceholder.Item>
            <SkeletonPlaceholder.Item
              width={responsiveWidth(90)}
              height={responsiveHeight(6)}
              marginTop={responsiveHeight(1)}
            />
          </SkeletonPlaceholder.Item>
        ) : type === 'Review' ? (
          <View style={[styles.viewOfReview, reviewStyle]}>
            <SkeletonPlaceholder.Item
              width={responsiveWidth(40)}
              height={responsiveHeight(3)}
              borderRadius={10}
            />
          </View>
        ) : type === 'Comments' ? (
          <View style={styles.viewOfComments}>
            <SkeletonPlaceholder.Item
              width={responsiveWidth(40)}
              height={responsiveHeight(1)}
              borderRadius={10}
            />
            <SkeletonPlaceholder.Item
              width={responsiveWidth(70)}
              height={responsiveHeight(1)}
              borderRadius={10}
              marginTop={responsiveHeight(1)}
            />
            <SkeletonPlaceholder.Item
              width={responsiveWidth(80)}
              height={responsiveHeight(1)}
              borderRadius={10}
              marginTop={responsiveHeight(1)}
            />
          </View>
        ) : type === 'NewProfile' ? (
          <View style={styles?.mainViewProfileNew}>
            <View style={styles.NewProfileDesign}></View>
            <View style={styles.profileLineStyle} />
            <View style={styles.profileLineStyleContainer} />
            <View style={styles.profileLineStyleContainer} />
            <View style={styles.profileLineStyleContainer} />
            <View style={styles.profileLineStyleContainer} />
            <View style={styles.profileLineStyleContainer} />
            <View style={styles.profileLineStyleContainer} />
          </View>
        ) : (
          <View style={[styles.addReviewView]}>
            <View style={styles.AddReviewCircle} />
            <View style={styles.viewOfText}>
              <View style={styles.textSkeleton} />
              <View style={styles.viewOfLastSkeleton} />
              <View style={styles.viewOfLastSkeleton} />
              {type === 'ReviewCard' ? (
                <View style={styles.FourthViewOfLastSkeleton} />
              ) : (
                <Text />
              )}
            </View>
          </View>
        )}
      </SkeletonPlaceholder>
    );
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {new Array(Length).fill(0).map((item, index) => renderItem())}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: responsiveHeight(6),

    width: '100%',
  },
  mainViewOfSkeleton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: responsiveHeight(2),
    marginLeft: responsiveWidth(4),
  },
  addReviewView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: responsiveHeight(2),
    bottom: responsiveHeight(2),
  },

  subViewOfListing: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ListingView: {
    height: responsiveHeight(28),
    width: responsiveWidth(70),
    borderRadius: 4,
    paddingTop: responsiveHeight(2),
    backgroundColor: Colors.skeletonHighlight,
    borderColor: Colors.skeletonBackground,
  },

  secondViewOfListing: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(2),
  },
  underScoreView: {
    width: responsiveWidth(4),
    height: responsiveHeight(0.6),
    borderRadius: 4,
    marginTop: responsiveHeight(1.6),
    marginLeft: responsiveWidth(1.5),
  },
  secondCardListing: {
    height: responsiveHeight(28),
    width: responsiveWidth(70),
    borderRadius: 4,
    paddingTop: responsiveHeight(2),
    marginLeft: responsiveWidth(2),
    backgroundColor: Colors.skeletonHighlight,
    borderColor: Colors.skeletonBackground,
  },
  ImagePlacHolder: {
    height: responsiveHeight(14),
    width: responsiveWidth(65),
    borderRadius: 4,
    alignSelf: 'center',
  },
  viewOfText: {
    marginLeft: responsiveWidth(4),
  },
  paymentOfText: {
    width: responsiveWidth(10),
    height: 20,
    borderRadius: 4,
  },

  mainViewofDetail: {
    flexDirection: 'row',
    marginVertical: responsiveWidth(1),
  },
  venddorDetail: {
    marginVertical: responsiveWidth(0.5),
  },
  historyMainViewofDetail: {
    flexDirection: 'row',
    marginHorizontal: responsiveWidth(1.5),
  },

  circle: {
    width: responsiveWidth(16),
    height: responsiveHeight(8),
    borderRadius: 80 / 2,
    bottom: responsiveHeight(2),
    marginLeft: responsiveWidth(1.5),
  },
  listingCircle: {
    width: 30,
    height: 30,
    borderRadius: 30 / 2,
  },
  listingHeart: {
    width: 40,
    height: 40,
    borderRadius: 40 / 2,
  },
  textSkeleton: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(40),
    height: responsiveHeight(2),
    borderRadius: 4,
  },
  listingFirstText: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(30),
    height: responsiveHeight(2),
    borderRadius: 4,
    marginLeft: responsiveWidth(2),
  },
  viewOfLastSkeleton: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(70),
    height: responsiveHeight(2),
    borderRadius: 4,
  },
  mainViewProfileNew: {
    alignItems: 'center',
    width: responsiveWidth(94),
    alignSelf: 'center',
  },
  profileLineStyle: {
    marginTop: responsiveHeight(2),
    width: responsiveWidth(94),
    height: responsiveHeight(6),
    borderRadius: responsiveFontSize(1),
  },
  profileLineStyleContainer: {
    marginTop: responsiveHeight(2),
    width: responsiveWidth(94),
    height: responsiveHeight(20),
    borderRadius: responsiveFontSize(1),
  },
  TextOfListing: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(30),
    height: responsiveHeight(2),
    borderRadius: 4,
    marginLeft: responsiveWidth(2),
  },
  priceOfListing: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(20),
    height: responsiveHeight(2),
    borderRadius: 4,
  },
  historyView: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(25),
    height: responsiveHeight(2),
    borderRadius: 4,
  },

  paymenView: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(49),
    height: responsiveHeight(2.5),
    borderRadius: 4,
    marginLeft: -responsiveWidth(2),
  },
  VendderDetal: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(92),
    height: responsiveHeight(2.5),
    borderRadius: 4,
    alignSelf: 'center',
  },
  secondView: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(60),
    height: responsiveHeight(2),
    marginLeft: responsiveWidth(2),
    borderRadius: 4,
  },
  paymentValue: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(20),
    height: responsiveHeight(2.5),
    marginLeft: responsiveWidth(2),
    borderRadius: 4,
  },
  AddReviewCircle: {
    width: responsiveHeight(8),
    height: responsiveHeight(8),
    borderRadius: responsiveHeight(8) / 2,
    marginLeft: responsiveWidth(2),
  },
  NewProfileDesign: {
    width: responsiveHeight(14),
    height: responsiveHeight(14),
    borderRadius: responsiveFontSize(14) / 2,
    marginTop: responsiveHeight(2),
    alignSelf: 'center',
  },
  FourthViewOfLastSkeleton: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(70),
    height: responsiveHeight(2),
    borderRadius: 4,
  },
});

export default ReviewsLoader;
