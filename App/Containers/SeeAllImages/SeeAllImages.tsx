import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {
  ArrowButton,
  CrossButton,
  ImageBackground,
  Modal,
} from '../../Components';
import {FONT_SIZE, navigation} from '../../Constants';
import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {ROW} from '../../Themes/Helpers';

const HEIGHT = responsiveHeight(75);
export interface Props {
  vehicle?: any;
  hostRef?: any;
}
const SeeAllImages: React.FC<Props> = ({vehicle, hostRef}) => {
  const getMarketPlaceDetailByGarageId = useSelector(
    (state: IState) => state?.vehicle?.getMarketPlaceDetailByGarageId
  );

  const safeAreaStyle = useSafeAreaStyle();
  const [currentIndex, setcurrentIndex] = useState(0);
  const [currentIndicator, setCurrentIndicator] = useState(0);
  const [initialImage, setInitialImage] = useState(vehicle?.garageThumbnail);
  const [list, setlist]: any = useState([
    {
      id: 1,
      path: vehicle?.garageThumbnail,
      angle: 1,
    },
  ]);

  const [showFullScreenModal, setshowFullScreenModal] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const closeFullScreenModal = () => {
    setshowFullScreenModal(false);
  };
  const onScrollEnd = (e) => {
    let pageNumber = Math.min(
      Math.max(Math.floor(e.nativeEvent.contentOffset.x / HEIGHT), 0),
      getMarketPlaceDetailByGarageId?.data?.garageImages?.length
    );
    let indicatorNumber = Math.min(
      Math.max(
        Math.floor(e.nativeEvent.contentOffset.x / responsiveWidth(100)),
        0
      ),
      getMarketPlaceDetailByGarageId?.data?.garageImages?.length
    );

    setCurrentIndicator(indicatorNumber);
    setcurrentIndex(pageNumber);
  };
  useEffect(() => {
    getMarketPlaceDetailByGarageId?.data?.garageImages?.length > 0 &&
      setlist(getMarketPlaceDetailByGarageId?.data?.garageImages);
  }, [getMarketPlaceDetailByGarageId?.data?.garageImages]);
  const renderItemForFullScreen = ({item, index}: any) => {
    return (
      <View style={styles.fullScreenImageView}>
        <ImageBackground
          placeHolderType={'Car'}
          resizeMode={FastImage.resizeMode.contain}
          style={styles.fullScreenImage}
          source={{
            uri: item?.path || vehicle?.garageThumbnail,
          }}
        />
      </View>
    );
  };
  useImperativeHandle(hostRef, () => ({
    showFullImage,
  }));

  const showFullImage = () => {
    setcurrentIndex(currentIndicator);
    setshowFullScreenModal(true);
  };

  const keyExtractor = (item, index) => index.toString();
  const renderInneItem = ({item, index}: any) => {
    return (
      <View
        style={[
          styles.indicator,
          {
            backgroundColor:
              index === currentIndicator ? Colors.white : Colors.greyText,
          },
        ]}
      />
    );
  };
  const renderItem = ({item, index}: any) => {
    const onPress = () => {
      setcurrentIndex(index);
      setInitialImage(item?.path);
      setshowFullScreenModal(true);
    };

    return (
      <View style={styles.imageWrapper}>
        <ImageBackground
          loaderType={'SkeletonPlaceholder'}
          placeHolderType={'Car'}
          style={styles.topImage}
          source={{uri: item?.path || initialImage}}
          resizeMode={FastImage.resizeMode.cover}
        />
      </View>

      // <TouchableOpacity
      //   style={[
      //     styles.imageWrapper,
      //     index === currentIndex ? styles.selectedImage : null,
      //   ]}
      //   onPress={onPress}>
      //   <Image
      //     placeHolderType={'Car'}
      //     style={styles.image}
      //     source={{uri: item?.path, priority: FastImage.priority.high}}
      //     resizeMode={FastImage.resizeMode.cover}
      //   />
      // </TouchableOpacity>
    );
  };
  const onShowFullScreenModal = () => {
    setshowFullScreenModal(true);
  };

  const scrollToIndex = (index) => {
    requestAnimationFrame(() => {
      flatListRef.current.scrollToIndex({
        animated: true,
        index: index,
      });
    });
  };

  const onPressUp = () => {
    if (currentIndex > 0) {
      scrollToIndex(currentIndex - 1);
      setcurrentIndex((p) => p - 1);
    }
  };

  const getItemLayout = (data, index) => ({
    length: HEIGHT,
    offset: HEIGHT * index,
    index,
  });

  const onPressDown = () => {
    if (
      currentIndex <
      getMarketPlaceDetailByGarageId?.data?.garageImages?.length - 1
    ) {
      scrollToIndex(currentIndex + 1);
      setcurrentIndex((p) => p + 1);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        pagingEnabled={true}
        style={styles.flatList}
        showsVerticalScrollIndicator={false}
        data={list}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        onMomentumScrollEnd={onScrollEnd}
        showsHorizontalScrollIndicator={false}
      />
      <FlatList
        pagingEnabled={true}
        nestedScrollEnabled
        horizontal
        style={styles.bottomDots}
        showsVerticalScrollIndicator={false}
        data={list}
        keyExtractor={keyExtractor}
        renderItem={renderInneItem}
        showsHorizontalScrollIndicator={false}
      />
      <Modal
        contentStyle={styles.modal}
        closeModal={closeFullScreenModal}
        visible={showFullScreenModal}>
        <CrossButton
          style={[styles.crossButton, safeAreaStyle]}
          onPress={closeFullScreenModal}
        />
        {currentIndex !== 0 && (
          <TouchableOpacity
            style={[styles.arrowButton, styles.top]}
            onPress={onPressUp}>
            <ArrowButton size={responsiveHeight(7)} type={'up'} />
          </TouchableOpacity>
        )}

        {currentIndex !==
          getMarketPlaceDetailByGarageId?.data?.garageImages?.length - 1 && (
          <TouchableOpacity
            style={[styles.arrowButton, styles.bottom]}
            onPress={onPressDown}>
            <ArrowButton size={responsiveHeight(7)} type={'down'} />
          </TouchableOpacity>
        )}
        <FlatList
          ref={flatListRef}
          horizontal
          pagingEnabled
          initialScrollIndex={currentIndex}
          indicatorStyle={'white'}
          style={styles.secondFlatList}
          showsVerticalScrollIndicator={false}
          data={getMarketPlaceDetailByGarageId?.data?.garageImages}
          keyExtractor={keyExtractor}
          renderItem={renderItemForFullScreen}
          onMomentumScrollEnd={onScrollEnd}
          getItemLayout={getItemLayout}
        />
      </Modal>

      {/*
      ) : (
        <View style={styles.emptyScreen}>
          <Text style={styles.emptyScreenText}>No photos</Text>
        </View>
      )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    flex: 1,
    paddingTop: responsiveHeight(1),
  },
  topImage: {
    height: responsiveHeight(28),
    width: '100%',
    justifyContent: 'space-between',
  },

  row: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: responsiveHeight(10),
    width: responsiveWidth(90),
    height: responsiveHeight(10),
    backgroundColor: 'green',
  },
  bottomDots: {
    position: 'absolute',
    zIndex: 2,
    bottom: responsiveHeight(1.5),
    alignSelf: 'center',
  },
  indicator: {
    width: responsiveWidth(1.5),
    marginHorizontal: responsiveWidth(0.5),
    height: responsiveWidth(1.5),
    borderRadius: responsiveWidth(1.5),
  },
  detailsTopView: {...ROW, paddingVertical: '5%'},
  detailsTopViewLeft: {flex: 1, paddingRight: '2%'},

  text1: {
    color: Colors.white,
    fontSize: responsiveHeight(2),
    fontFamily: Fonts.bold,
  },
  text2: {
    color: Colors.lightText,
    fontSize: responsiveHeight(1.7),
    fontFamily: Fonts.light,
  },
  bottomView: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  fullScreenIcon: {
    top: responsiveHeight(25),
    right: responsiveHeight(1.5),
    position: 'absolute',
    backgroundColor: Colors.transparent,
    alignSelf: 'flex-end',
    zIndex: 5,
  },
  imageWrapper: {
    height: responsiveHeight(28),
    width: responsiveWidth(100),
  },
  selectedImage: {
    borderColor: Colors.white,
  },
  image: {
    height: '100%',
    width: '100%',
  },
  modal: {
    backgroundColor: Colors.black,
    flex: 1,
  },
  fullScreenImageView: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  fullScreenImage: {
    height: responsiveWidth(100),
    width: HEIGHT,
    alignSelf: 'center',
    backgroundColor: Colors.black,
  },
  crossButton: {
    marginLeft: responsiveWidth(80),
    right: 0,
  },
  arrowButton: {
    zIndex: 1,
    position: 'absolute',
    alignSelf: 'center',
    width: responsiveHeight(10),
    height: responsiveHeight(6),
    justifyContent: 'center',
    alignItems: 'center',
  },
  top: {
    top: responsiveHeight(11),
  },
  bottom: {bottom: responsiveHeight(1)},
  emptyScreen: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  emptyScreenText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveHeight(2),
  },
  flatList: {},
  secondFlatList: {
    alignSelf: 'center',
    height: responsiveWidth(100),
    width: HEIGHT,
    transform: [{rotateZ: '90deg'}],
  },
  personImageView: {
    top: responsiveHeight(5),
    right: responsiveHeight(1.5),
    position: 'absolute',
    backgroundColor: Colors.grey,
    alignSelf: 'flex-end',
    zIndex: 5,
    borderWidth: responsiveWidth(0.2),
    borderColor: Colors?.lightOrange,
  },

  backButtonWrapper: {},

  goldenTickStyle: {
    top: responsiveHeight(5),
    right: responsiveHeight(5),
    position: 'absolute',
    alignSelf: 'flex-end',
    zIndex: 5,
    width: responsiveHeight(3),
    height: responsiveHeight(3),
  },
});
const SeeAll = forwardRef(
  (props: Props, ref): React.Node => <SeeAllImages {...props} hostRef={ref} />
);

SeeAll.displayName = 'SeeAllImages';

module.exports = SeeAll;
// export default SeeAllImages;
