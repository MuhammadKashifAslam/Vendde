import React, {useEffect, useState} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {FlatList, PanGestureHandler} from 'react-native-gesture-handler';
import {useSharedValue, withSpring} from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  ArrowView,
  EmptyScreenMessage,
  GarageImagesLoader,
  Image,
  ImageAnimation,
} from '../../Components';
import {FONT_SIZE, ICON_SIZE, PipeLineType} from '../../Constants';
import {CategoryActions} from '../../Constants/ActionNames';
import {GoldenTick} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {FullScreenImageView} from '../Chat/chatComponents';
interface Props {
  item: any;
  type?: any;
  listingVenddor?: any;
  inProcessVenndor?: any;
  onPressFavourite?: any;
  containerStyle?: any;
  usedIn?: any;
}
export const Listing: React.FC<Props> = ({
  item,
  type,
  listingVenddor,
  inProcessVenndor,
  onPressFavourite,
  containerStyle,
  usedIn,
}) => {
  const dispatch = useDispatch();
  const [showOptions, setshowOptions] = useState(false);
  const [currentIndex, setcurrentIndex] = useState(0);
  const animation = useSharedValue(0.999);
  const garageVehicleImages = useSelector(
    (state: IState) => state?.category?.garageVehicleImages
  );
  const [showFullImage, setshowFullImage] = useState(false);
  const [selectedImage, setselectedImage] = useState(null);
  const [firstState, setfirstState] = useState(false);
  const beginAnimation = () => {
    animation.value = 0.999;
    setTimeout(() => {
      (animation.value = withSpring(1)), {};
    }, 10);
  };

  useEffect(() => {
    setselectedImage(
      item?.singleImagePath
        ? item?.singleImagePath
        : item?.garageImages
        ? item?.garageImages[0]?.path
        : ''
    );

    setcurrentIndex(0);

    if (
      garageVehicleImages?.data?.length &&
      garageVehicleImages?.data[0].garageId !== item?.garageId
    ) {
      setshowOptions(false);
    }

    //shahzeb commented it because it is merging garage/favorite/listting images with each other because same variable is being used for all of them
    //if (showOptions) {
    //   if (garageVehicleImages?.data) {
    //     if (garageVehicleImages?.data[0]?.garageId !== item?.garageId) {
    //     getImages()
    //     }
    //   } else {
    //     getImages()
    //   }
    // }

    beginAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item, garageVehicleImages?.data]);

  const getImages = () => {
    dispatch(CategoryActions.fetchGarageCarDetailRequest(item?.garageId));
  };

  const keyExtractor = (index: any) => index.toString();
  const renderItem = ({item, index}: any) => {
    const onPress = () => {
      setcurrentIndex(index);

      setselectedImage(
        garageVehicleImages?.data?.length
          ? garageVehicleImages?.data[index].path
          : item?.singleImagePath
          ? item?.singleImagePath
          : item?.garageImages
          ? item?.garageImages[0]?.path
          : ''
      );
    };
    return (
      <TouchableOpacity
        style={[styles.button, item?.checked && styles.buttonSelected]}
        onPress={onPress}>
        <Image
          style={[
            styles.buttonIcon,
            index === currentIndex && styles.buttonIconSelected,
          ]}
          loaderSize={ICON_SIZE.s}
          loaderColor={Colors.primary}
          resizeMode={FastImage.resizeMode.cover}
          source={{
            uri: item?.path
              ? item?.path
              : item?.garageImages
              ? item?.garageImages[0]?.path
              : 'asd',
            priority: FastImage.priority.high,
          }}
        />
      </TouchableOpacity>
    );
  };
  const onPressArrow = () => {
    setfirstState(!firstState);
    setshowOptions((p) => !p);
    getImages();
  };

  const closeImageModal = () => {
    setshowFullImage(false);
  };

  const openImageModal = () => {
    setshowFullImage(true);
  };
  return (
    <View style={[styles.container]}>
      {(type === PipeLineType.InProcess || type === PipeLineType.Garage) && (
        <View style={styles.upperView}>
          {type === PipeLineType.InProcess ? (
            <View style={styles.emptyView} />
          ) : (
            <View style={styles.emptyView} />
          )}
          {(type === PipeLineType.Garage && !inProcessVenndor?.imageUrl) ||
          (type === PipeLineType.InProcess &&
            !listingVenddor?.imageUrl) ? null : (
            <View>
              <Image
                circular
                size={responsiveFontSize(6)}
                placeHolderType={'User'}
                source={{
                  uri:
                    type === PipeLineType.Garage
                      ? inProcessVenndor?.imageUrl
                        ? inProcessVenndor?.imageUrl
                        : ''
                      : type === PipeLineType.InProcess
                      ? listingVenddor?.imageUrl
                      : ' ',
                }}
              />
              <View style={styles.goldenTick}>
                {type === PipeLineType.Garage ? (
                  item?.vehicleTrim?.garage?.garageVerifiedBy ? (
                    <GoldenTick
                      height={FONT_SIZE.x2Large}
                      width={FONT_SIZE.x2Large}
                      fill={Colors.white}
                    />
                  ) : null
                ) : (
                  type === PipeLineType.InProcess &&
                  item?.vehicleTrim?.garage?.garageVerifiedBy && (
                    <GoldenTick
                      height={FONT_SIZE.x3Large}
                      width={FONT_SIZE.x3Large}
                      fill={Colors.white}
                    />
                  )
                )}
              </View>
            </View>
          )}
        </View>
      )}

      <ImageAnimation
        onPress={openImageModal}
        image={selectedImage}
        heartDisabled={!!item?.orderFunnel}
        onPressFavourite={onPressFavourite}
        usedIn={usedIn}
      />

      <FullScreenImageView
        rotate={true}
        closeModal={closeImageModal}
        visible={showFullImage}
        imageSource={selectedImage}
      />
      {showOptions &&
        (garageVehicleImages?.loading ? (
          <GarageImagesLoader />
        ) : (
          <FlatList
            // dont import this flatList from react-native use from gesture-handler
            contentContainerStyle={
              {
                // marginHorizontal: responsiveFontSize(0),
                // backgroundColor: 'red',
                // width: responsiveWidth(90),
              }
            }
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            horizontal={true}
            data={garageVehicleImages?.data}
            extraData={garageVehicleImages?.data}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            style={styles.flatList}
            // numColumns={5}
            ListEmptyComponent={
              <EmptyScreenMessage
                style={styles.emptyScreenMessageStyle}
                message={{
                  details: 'No extra photos available',
                }}
              />
            }
          />
        ))}
      <TouchableOpacity style={styles.arrowButton} onPress={onPressArrow}>
        <ArrowView
          // backgroundColor={Colors.optionsView}
          open={!showOptions}
          size={responsiveFontSize(3)}
          style={styles.arrowContainer}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    justifyContent: 'space-between',
    // backgroundColor: Colors.primary,
  },
  arrowContainer: {backgroundColor: Colors.blackLight},
  searchButton: {
    width: '100%',
    // backgroundColor: Colors.primaryButtonDark,
    borderTopWidth: 1,
    borderTopColor: Colors.primary,
    zIndex: 1,
  },
  searchButtonTitle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    marginVertical: responsiveHeight(2.5),
  },

  upperView: {
    position: 'absolute',
    zIndex: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: responsiveWidth(2),
    flexDirection: 'row',
    alignSelf: 'center',
    width: responsiveWidth(100),
  },
  timerView: {
    backgroundColor: Colors?.darkBlack,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: responsiveWidth(1.5),
    ...BORDERRADIUS,
    flexDirection: 'row',
  },
  emptyView: {
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: responsiveWidth(1.5),
    ...BORDERRADIUS,
    flexDirection: 'row',
  },
  flatList: {
    width: responsiveWidth(95),
    // paddingHorizontal: responsiveFontSize(2),
    alignSelf: 'center',
  },

  button: {
    // borderWidth: 1,
  },
  buttonSelected: {borderColor: Colors.primaryButtonLight, borderWidth: 2},
  buttonIconSelected: {borderWidth: 2, borderColor: Colors.primaryButtonLight},
  buttonIcon: {
    height: responsiveHeight(10),
    width: responsiveWidth(88) / 4,
    // left: -1,
    // borderWidth: 1,
    borderRadius: 10,
    margin: responsiveHeight(0.5),
  },
  arrowButton: {paddingVertical: '1%'},
  emptyScreenMessageStyle: {
    width: responsiveWidth(95),
    paddingVertical: responsiveHeight(5),
    alignContent: 'center',

    alignSelf: 'center',
  },
  timerText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    marginLeft: responsiveWidth(2),
    fontFamily: Fonts.bold,
  },

  goldenTick: {position: 'absolute', marginLeft: responsiveWidth(-2)},
});
