// import React, {useEffect, useState} from 'react';
// import {FlatList, StyleSheet, View} from 'react-native';
// import {
//   responsiveFontSize,
//   responsiveHeight,
//   responsiveWidth,
// } from 'react-native-responsive-dimensions';
// import {useDispatch, useSelector} from 'react-redux';
// import {
//   Button,
//   ListingCard,
//   MiddleText,
//   Modal,
//   ReviewsLoader,
// } from '../../../Components';
// import {FONT_SIZE} from '../../../Constants';
// import {VehicleActions} from '../../../Constants/ActionNames';
// import {IState} from '../../../Models';
// import {ROUTE} from '../../../Navigation/RouteNames';
// import {Colors} from '../../../Themes';
// import {BORDERRADIUS} from '../../../Themes/Helpers';
// import {cloneDeep} from '../../../Utilities';
// import ShowAllListing from '../ShowAll/ShowAllListing';
// const ActiveListing = ({data, From, closeModal, navigation}) => {
//   const dispatch = useDispatch();

//   const muverDetails = useSelector(
//     (state: IState) => state?.vehicle?.muverDetails
//   );
//   const user = useSelector((state: IState) => state.user.user);

//   const [showAll, setshowAll] = useState(false);
//   const closeListingModal = () => {
//     setshowAll(false);
//   };

//   const [allList, setallList] = useState([]);
//   const [dataList, setdataList] = useState([]);

//   const keyExtractor = (item, index) => index.toString();
//   const onPress = (item) => {
//     navigation.navigate(ROUTE.ListingVehicleDetails, {
//       screen: ROUTE.ListingVehicleDetails,
//       data: {
//         ...item,
//       },
//       from: ROUTE?.MUVERDETAILS,
//     });
//     setshowAll(false);
//     closeModal();
//   };

//   const reloadList = () => {
//     dispatch(VehicleActions.getMuversDetailsByIdRequest(data?.userId, true));
//   };
//   const renderItem = ({item}: any) => {
//     return (
//       <ListingCard
//         style={styles?.listingCard}
//         From={ROUTE?.MUVERDETAILS}
//         reloadList={reloadList}
//         item={item}
//         profileImage={
//           data?.imageUrl
//             ? data?.imageUrl
//             : '' || data?.venddorThumbnail
//             ? data?.venddorThumbnail
//             : ''
//         }
//         onPress={onPress}
//         userId={user?.userId}

//         // listingPriceStyle={styles?.milageStyle}
//       />
//     );
//   };

//   const clearData = () => {
//     dispatch(VehicleActions.getMuversDetailsByIdSuccess(null));
//   };

//   useEffect(() => {
//     if (data) {
//       dispatch(VehicleActions.getMuversDetailsByIdRequest(data?.userId));
//     }

//     return clearData;
//   }, [data]);

//   useEffect(() => {
//     let list = cloneDeep(muverDetails?.data);
//     if (muverDetails && muverDetails?.data) {
//       let data = [];

//       if (list && list?.garageItems) {
//         if (list?.garageItems?.length > 3) {
//           data = list?.garageItems.slice(0, 3);
//         } else {
//           data = list?.garageItems;
//         }

//         setdataList(data);
//         setallList(list?.garageItems);
//       }
//     }
//   }, [muverDetails?.data]);

//   const onSeeAllButtonPressed = () => {
//     setshowAll(true);
//   };
//   const alsoCloseMuverDetail = () => {
//     closeModal();
//   };

//   return (
//     <View style={styles.container}>
//       {allList?.length ? (
//         <MiddleText
//           isBold
//           text={'Listings'}
//           size={3}
//           style={styles?.listing}
//           left
//           textTransform={'capitalize'}
//         />
//       ) : null}

//       {muverDetails?.loading ? (
//         <ReviewsLoader Length={1} type={'Listing'} />
//       ) : (
//         <>
//           <FlatList
//             style={styles?.flatList}
//             showsVerticalScrollIndicator={false}
//             data={dataList}
//             showsHorizontalScrollIndicator={false}
//             keyExtractor={keyExtractor}
//             renderItem={renderItem}
//             horizontal
//           />

//           {allList?.length > 3 && (
//             <Button
//               style={styles.button}
//               title={`See all ${allList?.length} listings`}
//               titleStyle={styles.buttonTitle}
//               onPress={onSeeAllButtonPressed}
//             />
//           )}
//         </>
//       )}
//       <Modal closeModal={closeListingModal} visible={showAll}>
//         <ShowAllListing
//           navigation={navigation}
//           MuverImage={data?.imageUrl || data?.venddorThumbnail}
//           visible={showAll}
//           listing
//           list={allList}
//           reloadList={reloadList}
//           title={
//             (data?.venddorName && data?.venddorName + ' ' + 'Listings') ||
//             data?.firstName + ' ' + data?.lastName + ' ' + 'Listings'
//           }
//           closeModal={closeListingModal}
//           alsoCloseMuverDetail={alsoCloseMuverDetail}
//         />
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     justifyContent: 'space-between',
//     marginTop: responsiveHeight(4),
//   },
//   touchableStyle: {
//     width: responsiveWidth(85),
//     marginHorizontal: responsiveWidth(1),
//   },
//   milageStyle: {
//     width: responsiveWidth(40),
//     alignSelf: 'flex-start',
//   },
//   listingCard: {
//     width: responsiveWidth(85),
//     marginRight: responsiveWidth(2),
//   },
//   flatList: {
//     bottom: responsiveHeight(2),
//   },
//   listing: {
//     marginTop: responsiveHeight(2),
//     paddingLeft: responsiveWidth(2),
//   },

//   button: {
//     backgroundColor: Colors?.whiteWithLowOpacity,
//     alignSelf: 'center',
//     padding: responsiveFontSize(1.2),
//     height: responsiveHeight(6),
//     marginTop: '8%',
//     width: '100%',
//     ...BORDERRADIUS,
//   },
//   buttonTitle: {
//     textTransform: 'none',
//     fontSize: FONT_SIZE.small,
//   },
// });

// export default ActiveListing;

import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  EmptyScreenMessage,
  ListingCard,
  MiddleText,
  Modal,
  ReviewsLoader,
} from '../../../Components';
import {FONT_SIZE} from '../../../Constants';
import {UserActions} from '../../../Constants/ActionNames';
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';
import ShowAllListing from '../ShowAll/ShowAllListing';
const ActiveListing = ({data, From, closeModal, navigation}) => {
  const dispatch = useDispatch();

  const getVenddorListingVehicle = useSelector(
    (state: IState) => state?.user?.getVenddorListingVehicle
  );
  const user = useSelector((state: IState) => state.user.user);

  const [showAll, setshowAll] = useState(false);

  const closeListingModal = () => {
    setshowAll(false);
  };

  let payload = {
    searchFilter: {
      userName: data?.userName && data?.userName,
    },
    pageNumber: 1,
    searchtext: '',
    pageSize: 4,
  };

  const keyExtractor = (item, index) => index.toString();
  const onPress = (item) => {
    navigation.navigate(ROUTE.ListingVehicleDetails, {
      screen: ROUTE.ListingVehicleDetails,
      data: {
        ...item,
      },
      from: ROUTE?.MUVERDETAILS,
    });
    setshowAll(false);
    closeModal();
  };

  const reloadList = () => {
    dispatch(UserActions.getVenddorListingVehicleRequest(payload));
  };
  const renderItem = ({item}: any) => {
    return (
      <ListingCard
        style={styles?.listingCard}
        From={ROUTE?.MUVERDETAILS}
        reloadList={reloadList}
        item={item}
        profileImage={
          data?.imageUrl
            ? data?.imageUrl
            : '' || data?.venddorThumbnail
            ? data?.venddorThumbnail
            : ''
        }
        onPress={onPress}
        userId={user?.userId}

        // listingPriceStyle={styles?.milageStyle}
      />
    );
  };

  const clearData = () => {
    dispatch(UserActions.getVenddorListingVehicleSuccess(null));
  };

  useEffect(() => {
    if (data) {
      dispatch(UserActions.getVenddorListingVehicleRequest(payload));
    }

    return clearData;
  }, [data]);

  const onSeeAllButtonPressed = () => {
    setshowAll(true);
  };
  const alsoCloseMuverDetail = () => {
    closeModal();
  };

  return (
    <View style={styles.container}>
      <MiddleText
        isBold
        text={'Listings'}
        size={3}
        style={styles?.listing}
        left
        textTransform={'capitalize'}
      />

      {getVenddorListingVehicle?.loading && !getVenddorListingVehicle?.data ? (
        <ReviewsLoader Length={1} type={'Listing'} />
      ) : (
        <>
          <FlatList
            style={styles?.flatList}
            showsVerticalScrollIndicator={false}
            data={
              getVenddorListingVehicle?.data
                ? getVenddorListingVehicle?.data.slice(0, 2)
                : []
            }
            showsHorizontalScrollIndicator={false}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            horizontal
            ListEmptyComponent={
              <EmptyScreenMessage
                detailsStyle={styles.textWrapperStyle}
                message={{
                  details: !getVenddorListingVehicle?.datar
                    ? 'I’m looking for listing right now and I’m happy to help 😊 Message me anytime 👆'
                    : '',
                }}
              />
            }
          />

          {getVenddorListingVehicle?.data &&
            getVenddorListingVehicle?.totalItems > 3 && (
              <Button
                style={styles.button}
                title={`See all ${getVenddorListingVehicle?.totalItems} listings`}
                titleStyle={styles.buttonTitle}
                onPress={onSeeAllButtonPressed}
              />
            )}
        </>
      )}
      <Modal closeModal={closeListingModal} visible={showAll}>
        <ShowAllListing
          data={data}
          userId={user?.userId}
          navigation={navigation}
          MuverImage={data?.imageUrl || data?.venddorThumbnail}
          visible={showAll}
          listing
          list={getVenddorListingVehicle?.data || []}
          reloadList={reloadList}
          title={
            (data?.venddorName && data?.venddorName + "'s " + 'Listings') ||
            data?.firstName + ' ' + data?.lastName + "'s " + 'Listings'
          }
          closeModal={closeListingModal}
          alsoCloseMuverDetail={alsoCloseMuverDetail}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    marginTop: responsiveHeight(4),
  },
  touchableStyle: {
    width: responsiveWidth(85),
    marginHorizontal: responsiveWidth(1),
  },
  milageStyle: {
    width: responsiveWidth(40),
    alignSelf: 'flex-start',
  },
  listingCard: {
    width: responsiveWidth(85),
    marginRight: responsiveWidth(2),
  },
  flatList: {},
  listing: {
    marginTop: responsiveHeight(2),
    paddingLeft: responsiveWidth(0),
  },
  textWrapperStyle: {
    color: Colors?.white,
    width: responsiveWidth(88),
    textAlign: 'left',
    paddingLeft: responsiveWidth(1),
    fontSize: FONT_SIZE.medium,
    marginTop: responsiveHeight(1),
  },

  button: {
    backgroundColor: Colors?.whiteWithLowOpacity,
    alignSelf: 'center',
    padding: responsiveFontSize(1.2),
    height: responsiveHeight(6),
    marginTop: '8%',
    width: '100%',
    ...BORDERRADIUS,
  },
  buttonTitle: {
    textTransform: 'none',
    fontSize: FONT_SIZE.small,
  },
});

export default ActiveListing;
