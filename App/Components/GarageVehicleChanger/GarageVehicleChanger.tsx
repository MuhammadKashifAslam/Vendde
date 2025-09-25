import React, {useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowButton} from '../../Components';
import {
  FONT_SIZE,
  GarageVehicleChangerSize,
  ICON_SIZE,
  PipeLineType,
} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {getCommaSeparatedValue, keyExtractor} from '../../Utilities';
import {PipeLineActions} from '../../Constants/ActionNames';
import {useDispatch} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';

interface Props {
  lengthOfList?: any;
  index?: any;
  LoadingValue?: any;
  list?: any;
  dealStatus?: any;
  type?: 'garage' | 'memberGarage' | 'inprocess';
  getCurrentIndex?(index: number): void;
  vehicleStatus?: any;
}

const GarageVehicleChanger: React.FC<Props> = ({
  type,
  index,
  dealStatus,
  list,
  getCurrentIndex,
  LoadingValue,
  vehicleStatus,
}) => {
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setcurrentIndex] = useState(index);
  const dispatch = useDispatch();
  useEffect(() => {
    if (list?.length >= index) {
      requestAnimationFrame(() => {
        flatListRef?.current?.scrollToIndex({
          animated: true,
          index: index,
        });
      });
      setcurrentIndex(index);
      getCurrentIndex ? getCurrentIndex(index) : null;
    }
  }, [index]);

  const onPressNext = () => {
    if (currentIndex < list?.length - 1) {
      flatListRef?.current?.scrollToIndex({
        animation: true,
        index: currentIndex + 1,
      });
    }
    dispatch(PipeLineActions.getFundingSuccess({}));
    setcurrentIndex(currentIndex + 1);
    if (type === PipeLineType.Garage) {
      dispatch(PipeLineActions.setSelectedIndex(currentIndex + 1));
    } else if (type === PipeLineType.InProcess) {
      dispatch(PipeLineActions.setSelectedIndexInprocess(currentIndex + 1));
    } else {
      getCurrentIndex ? getCurrentIndex(currentIndex + 1) : null;
    }
  };
  const onPressPrevious = () => {
    if (currentIndex > 0) {
      flatListRef?.current?.scrollToIndex({
        animation: true,
        index: currentIndex - 1,
      });
    }

    setcurrentIndex(currentIndex - 1);
    dispatch(PipeLineActions.getFundingSuccess({}));

    if (type === PipeLineType.Garage) {
      dispatch(PipeLineActions.setSelectedIndex(currentIndex - 1));
    } else if (type === PipeLineType.InProcess) {
      dispatch(PipeLineActions.setSelectedIndexInprocess(currentIndex - 1));
    } else {
      getCurrentIndex ? getCurrentIndex(currentIndex - 1) : null;
    }
  };
  const onLongPressNext = () => {
    flatListRef?.current?.scrollToIndex({
      animation: true,
      index: list?.length - 1,
    });

    dispatch(PipeLineActions.getFundingSuccess({}));

    setcurrentIndex(list?.length - 1);
    if (type === PipeLineType.Garage) {
      dispatch(PipeLineActions.setSelectedIndex(list?.length - 1));
    } else if (type === PipeLineType.InProcess) {
      dispatch(PipeLineActions.setSelectedIndexInprocess(list?.length - 1));
    } else {
      getCurrentIndex ? getCurrentIndex(list?.length - 1) : null;
    }
  };
  const onLongPressPrevious = () => {
    flatListRef?.current?.scrollToIndex({
      animation: true,
      index: 0,
    });
    setcurrentIndex(0);
    dispatch(PipeLineActions.getFundingSuccess({}));
    if (type === PipeLineType.Garage) {
      dispatch(PipeLineActions.setSelectedIndex(0));
    } else if (type === PipeLineType.InProcess) {
      dispatch(PipeLineActions.setSelectedIndexInprocess(0));
    } else {
      getCurrentIndex ? getCurrentIndex(0) : null;
    }
  };
  const renderItem = ({item}) => {
    let id = item?.orderFunnel?.orderFunnelTypeId;
    let price =
      id === 2
        ? item?.orderFunnel?.agreement?.dealerEstimatedPrice
        : item?.listedVehicle?.listingPrice;
    item = item?.garageItem || item;
    return (
      <View style={styles.container}>
        <View style={styles.detailsWrapper}>
          <Text numberOfLines={1} style={styles.vehicleName}>
            {item?.year + ' ' + item?.makeName + ' ' + item?.modelName}{' '}
            {__DEV__ && item?.orderFunnel
              ? '(' + item?.orderFunnel?.orderFunnelId + ')'
              : null}
          </Text>
          <View style={styles.text_wrapper}>
            <Text numberOfLines={1} style={styles.vehicleType}>
              {getCommaSeparatedValue(item?.milage) +
                ' ' +
                item?.milageUnit +
                '   '}
            </Text>
            {type === 'memberGarage' && item?.garageStatusId === 8 ? (
              <>
                <View style={styles.dot} />
                <Text numberOfLines={1} style={styles.delistStyle}>
                  Delisted
                </Text>
              </>
            ) : null}

            {price &&
            item?.approvedPrice &&
            type !== PipeLineType.Garage &&
            type !== PipeLineType.InProcess ? (
              <>
                <View style={styles.dot} />
                <Text numberOfLines={1} style={styles.vehicleType}>
                  {'   ' +
                    '$' +
                    getCommaSeparatedValue(item?.approvedPrice) +
                    '   '}
                </Text>
              </>
            ) : type === PipeLineType.Garage &&
              type !== PipeLineType.InProcess &&
              price ? (
              <>
                <View style={styles.dot} />
                <Text numberOfLines={1} style={styles.vehicleType}>
                  {'$' + getCommaSeparatedValue(price) + '   '}
                </Text>
              </>
            ) : null}

            {dealStatus && (
              <>
                <View style={styles.dot} />
                <Text numberOfLines={1} style={styles.vehicleType}>
                  {'Deal #' + dealStatus?.dealId}
                </Text>
              </>
            )}
            {vehicleStatus ? (
              <>
                <View style={styles.dot} />
                <Text numberOfLines={1} style={styles.vehicleType}>
                  {vehicleStatus}
                </Text>
              </>
            ) : null}
          </View>
        </View>
      </View>
    );
  };
  const getItemLayout = (data: any, index: any) => ({
    length: GarageVehicleChangerSize,
    offset: GarageVehicleChangerSize * index,
    index,
  });

  return (
    <>
      <View style={styles.dataView}>
        <TouchableOpacity
          disabled={list?.length - currentIndex === list?.length}
          onPress={onPressPrevious}
          onLongPress={onLongPressPrevious}
          style={styles.arrowButtonWrapper}>
          {currentIndex > 0 && (
            <ArrowButton
              size={ICON_SIZE.m}
              type={'left'}
              color={Colors.white}
              withBackGround
              style={styles.arrowBackground}
            />
          )}
        </TouchableOpacity>
        <FlatList
          ref={flatListRef}
          maxToRenderPerBatch={60}
          showsHorizontalScrollIndicator={false}
          data={list}
          style={styles.flatList}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          indicatorStyle={'white'}
          scrollEnabled={false}
          getItemLayout={getItemLayout}
        />
        <TouchableOpacity
          disabled={list?.length - currentIndex <= 1}
          onPress={onPressNext}
          onLongPress={onLongPressNext}
          style={styles.arrowButtonWrapper}>
          {list?.length - currentIndex === 1 ? null : LoadingValue ? (
            <ActivityIndicator
              style={styles.activityIndicator}
              size={responsiveFontSize(3)}
              color={Colors.favorite}
            />
          ) : (
            <ArrowButton
              size={ICON_SIZE.m}
              type={'right'}
              color={Colors.white}
              withBackGround
              style={styles.arrowBackground}
            />
          )}
        </TouchableOpacity>
      </View>

      {__DEV__ ? (
        <Text style={[styles.vehicleName, styles.center]}>
          {currentIndex}/{list?.length - 1} DEV
        </Text>
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(80),
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowBackground: {backgroundColor: Colors.newWhite},
  dataView: {
    paddingVertical: responsiveHeight(3),
    paddingHorizontal: '3%',
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: Colors.blackLight,
  },
  arrowButtonWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(2),
    width: responsiveWidth(7),
  },
  detailsWrapper: {
    flex: 10,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: responsiveFontSize(1),
  },
  text_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  activityIndicator: {width: '10%', marginLeft: '9%'},
  vehicleName: {
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
  },
  vehicleType: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    paddingLeft: responsiveFontSize(1),
  },
  delistStyle: {
    color: Colors.golden,
    fontSize: FONT_SIZE.medium,
    paddingLeft: responsiveFontSize(1),
  },
  dot: {
    color: Colors.lightText,
    backgroundColor: Colors.white,
    width: responsiveFontSize(0.5),
    height: responsiveFontSize(0.5),
    borderRadius: responsiveFontSize(3),
  },
  flatList: {
    alignSelf: 'center',
  },
  center: {
    alignSelf: 'center',
    marginTop: -(FONT_SIZE.large + responsiveHeight(0.5)),
  },
});

const MemodFuncComponent = React.memo(GarageVehicleChanger);
export default MemodFuncComponent;
