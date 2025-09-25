import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, Header, Loader, VideoPlayer} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import BundlesProducts from '../ProtectionPlans/BundlesProducts';

const PlanDetail = ({
  onPress,
  list,
  currentIndex,
  disabled,
  swap,
  setModal,
}: any) => {
  return (
    <>
      <Header
        translucent
        title={'EXTENDED PROTECTION'}
        onBackPress={setModal}
        type={'Setting_Header'}
      />
      <ScrollView keyboardShouldPersistTaps={'handled'} overScrollMode="never">
        <View style={styles.modalContainer}>
          <VideoPlayer
            videoId={'https://player.vimeo.com/video/658801821?h=c3c29c1556'}
          />
          <View style={styles.innerContainer}>
            <View style={styles.topTextView}>
              <Text style={styles.topText}>Includes</Text>
            </View>
            {list[currentIndex]?.productsList ? (
              <BundlesProducts
                list={list?.length ? list[currentIndex]?.productsList : []}
              />
            ) : (
              <Text style={[styles.productName, styles.description]}>
                {list && list[currentIndex]?.description}
              </Text>
            )}
          </View>
          <View style={styles.priceView}>
            <Text style={styles.topText}>
              {'$' + list[currentIndex]?.price || 0}
            </Text>
          </View>
          <View style={styles.bottomView}>
            {disabled ? (
              <Loader loading={disabled} />
            ) : (
              <Button
                title={
                  list[currentIndex]?.isPlanSelected && swap
                    ? '- Remove'
                    : '+ Add'
                }
                onPress={onPress}
                style={[
                  styles.modalBtn,
                  {
                    backgroundColor:
                      list[currentIndex]?.isPlanSelected && swap
                        ? Colors.ErrorColor
                        : Colors.primaryButton,
                  },
                ]}
                titleStyle={styles.buttonTitle}
              />
            )}
          </View>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: Colors.primaryBgColor,
    width: responsiveWidth(100),
    height: responsiveHeight(100),
  },
  innerContainer: {
    paddingLeft: responsiveWidth(6),
    height: responsiveHeight(34),
  },
  topTextView: {
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(5),
    flexDirection: 'row',
    paddingBottom: '3%',
  },
  priceView: {
    alignItems: 'center',
    marginTop: responsiveHeight(4),
  },
  topText: {
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    color: Colors.white,
  },
  bottomView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: responsiveHeight(7),
  },
  productName: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    marginLeft: '3%',
  },

  description: {
    marginVertical: '2%',
  },
  modalBtn: {
    position: 'absolute',
    zIndex: 2,
    height: responsiveHeight(8.5),
    width: responsiveWidth(90),
  },
  buttonTitle: {
    textTransform: 'capitalize',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
  },
});

export default PlanDetail;
