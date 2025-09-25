import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {IntrestedMemberLoader} from '..';
import {VenddeContactSheet} from '../../Components';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';

import RBSheet from 'react-native-raw-bottom-sheet';
import Animated, {FadeIn} from 'react-native-reanimated';
import {useDispatch} from 'react-redux';
import {ArrowButton, Image} from '../';
import {FONT_SIZE, UserRole} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {UserData} from '../../Models/UserData';

export interface Props {
  style?: StyleProp<ViewStyle>;
  vehicle?: any;
  usedIn?: any;
}

const SIZE = responsiveHeight(5);
const IntrestedMemberList: React.FC<Props> = ({style, vehicle, usedIn}) => {
  const dispatch = useDispatch();
  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const getIntrestedMember = useSelector(
    (state: IState) => state?.user?.getIntrestedMember
  );
  const VenddeContactActionSheetRef = useRef<RBSheet>(null);
  const [isOpen, setisOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<UserData>(null);
  const getMarketPlaceDetailByGarageId = useSelector(
    (state: IState) => state?.vehicle?.getMarketPlaceDetailByGarageId
  );

  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item, index}: any) => {
    return (
      <Animated.View entering={FadeIn.delay(100 * index)}>
        <TouchableOpacity
          disabled={
            roleId === UserRole?.member || userId === item?.userId
              ? true
              : false
          }
          onPress={() =>
            roleId === UserRole?.member ? null : switchModal(item)
          }>
          <Image
            circular
            size={SIZE}
            placeHolderType={'User'}
            style={styles.userImage}
            loaderType={'ActivityIndicator'}
            source={{uri: item.imageUrl}}
          />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const onChangeOpenState = () => {
    if (roleId !== 1) {
      setisOpen((p) => !p);
    }
  };
  const switchModal = (item) => {
    setSelectedItem(item);
    // setMsgWrite(false); kashif comment this becasue this one not used in
    // setvisible(!visible);
    openSheet();
  };
  const openSheet = () => {
    VenddeContactActionSheetRef?.current?.open();
  };
  const closeSheet = () => {
    VenddeContactActionSheetRef?.current?.close();
  };

  useEffect(() => {
    let data = {
      pageNumber: 1,
      pageSize: 10,
      searchFilter: {
        vehicleGarageId: vehicle?.garageId,
      },
    };

    dispatch(UserActions.getIntrestedMemberRequest(data));
  }, [vehicle]);

  return usedIn === ROUTE.MyListedVehicles ? (
    <View style={styles.container}>
      {getIntrestedMember?.loading ? (
        <IntrestedMemberLoader />
      ) : getIntrestedMember?.data?.items?.length === 0 ? null : isOpen ? (
        <View style={[styles.wrapper, style]}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={getIntrestedMember?.data?.items}
            horizontal
            contentContainerStyle={styles.contentContainerStyle}
            showsHorizontalScrollIndicator={false}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
          />
          <TouchableOpacity
            style={[styles.arrowButton, styles.arrowAbsolute]}
            onPress={onChangeOpenState}>
            <LinearGradient
              colors={[
                'rgba(41, 41, 41, 0.7)',
                'rgba(41, 41, 41, 0.6)',
                'rgba(41, 41, 41, 0.5)',
                'rgba(41, 41, 41, 0.6)',
                'rgba(41, 41, 41, 0.7)',
              ]}>
              <ArrowButton
                style={styles.arrowButton}
                onPress={onChangeOpenState}
                size={responsiveFontSize(4)}
                type={'left'}
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={[styles.wrapper, style]}>
          <TouchableOpacity
            onPress={onChangeOpenState}
            style={styles.intrestedMember}>
            <Image
              circular
              size={SIZE}
              placeHolderType={'User'}
              style={(styles.userImage, styles.dullImage)}
              loaderType={'ActivityIndicator'}
              source={{
                uri:
                  getIntrestedMember?.data?.items.length !== 0
                    ? getIntrestedMember?.data?.items[0].imageUrl
                    : '',
              }}
            />

            <Text style={styles.intrestedMemberCount}>
              {getIntrestedMember?.data?.items?.length}
            </Text>
          </TouchableOpacity>

          <Text style={styles.intrestedMemberText}>
            {getIntrestedMember?.data?.items?.length === 1
              ? 'Member is interested'
              : 'Multiple members are interested in this vehicle'}
          </Text>
        </View>
      )}
      <VenddeContactSheet
        closeSheet={closeSheet}
        data={selectedItem}
        ref={VenddeContactActionSheetRef}
      />
    </View>
  ) : (
    <View style={styles.container}>
      {!getMarketPlaceDetailByGarageId?.data?.viewedBy ? (
        <IntrestedMemberLoader />
      ) : getMarketPlaceDetailByGarageId?.data?.viewedBy?.length ===
        0 ? null : isOpen ? (
        <View style={[styles.wrapper, style]}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={getIntrestedMember?.data?.items}
            horizontal
            contentContainerStyle={styles.contentContainerStyle}
            showsHorizontalScrollIndicator={false}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
          />
          <View style={[styles.arrowButton, styles.arrowAbsolute]}>
            <LinearGradient
              colors={[
                'rgba(41, 41, 41, 0.7)',
                'rgba(41, 41, 41, 0.6)',
                'rgba(41, 41, 41, 0.5)',
                'rgba(41, 41, 41, 0.6)',
                'rgba(41, 41, 41, 0.7)',
              ]}>
              <ArrowButton
                style={styles.arrowButton}
                onPress={onChangeOpenState}
                size={responsiveFontSize(4)}
                type={'left'}
              />
            </LinearGradient>
          </View>
        </View>
      ) : (
        <View style={[styles.wrapper, style]}>
          <TouchableOpacity
            onPress={onChangeOpenState}
            style={styles.intrestedMember}>
            <Image
              circular
              size={SIZE}
              placeHolderType={'User'}
              style={(styles.userImage, styles.dullImage)}
              loaderType={'ActivityIndicator'}
              source={{
                uri:
                  getMarketPlaceDetailByGarageId?.data?.viewedBy?.length !== 0
                    ? getMarketPlaceDetailByGarageId?.data?.viewedBy[0].imageUrl
                    : '',
              }}
            />

            <Text style={styles.intrestedMemberCount}>
              {getMarketPlaceDetailByGarageId?.data?.viewedBy?.length}
            </Text>
          </TouchableOpacity>

          <Text style={styles.intrestedMemberText}>
            {getIntrestedMember?.data?.items?.length === 1
              ? 'Member is interested'
              : 'Multiple members are interested in this vehicle'}
          </Text>
        </View>
      )}
      <VenddeContactSheet
        closeSheet={closeSheet}
        data={selectedItem}
        ref={VenddeContactActionSheetRef}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  intrestedMember: {
    backgroundColor: 'black',
    borderColor: Colors.golden,
    borderWidth: responsiveHeight(0.1),
    height: SIZE,
    width: SIZE,
    borderRadius: SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  intrestedMemberCount: {
    color: 'white',
    fontFamily: Fonts.bold,
    textAlign: 'center',
    alignSelf: 'center',
    position: 'absolute',
    fontSize: FONT_SIZE.large,
  },
  intrestedMemberText: {
    paddingLeft: '2%',
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts?.light,
  },
  userImage: {
    marginLeft: responsiveWidth(3),
  },
  dullImage: {
    opacity: 0.6,
  },
  arrowButton: {
    padding: responsiveFontSize(1),
    height: SIZE,
    justifyContent: 'center',
  },
  arrowAbsolute: {
    position: 'absolute',
    right: 0,
  },
  contentContainerStyle: {
    paddingRight: responsiveHeight(7),
  },
});

const MemodFuncComponent = React.memo(IntrestedMemberList);
export default MemodFuncComponent;
