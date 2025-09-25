import React, {useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {AvoideKeyBoard, EmptyScreenMessage, TextInput} from '../../Components';
import {FONT_SIZE, navigation, UserRole} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {cloneDeep} from '../../Utilities';
import ConnectedMemberLoader from '../Loader/ConnectedMemberLoader';
import ReviewsLoader from '../Loader/ReviewLoader';
import ConnectedMemberDesign from './ConnectMemberDesign';

const ConnectedMember = ({
  titleStyle,
  type,
  onPressMember,
  From,
  isApiCall,
}) => {
  const dispatch = useDispatch();
  const user = useSelector((state: IState) => state.user.user);
  const getMuverConnectedMember = useSelector(
    (state: IState) => state.user.getMuverConnectedMember
  );
  const [matchingVenddorList, setMatchingVenddorList] = useState([]);

  const [search, setSearch] = useState('');
  const selectedMember: any = useRef([]);
  const keyExtractor = (index: any) => index.toString();
  const onPressMemberLocal = (values: any, state: any) => {
    if (state) {
      selectedMember.current = [...selectedMember.current, values];
    } else {
      const filteredList = selectedMember.current.filter((item: any) => {
        return item.userId !== values.userId;
      });

      selectedMember.current = filteredList;
    }
    onPressMember && onPressMember(selectedMember.current);
  };
  const renderItem = ({item}: any) => {
    return (
      <ConnectedMemberDesign
        item={item}
        type={type}
        isSelectAble={onPressMember}
        onPressMember={onPressMemberLocal}
        navigation={navigation}
      />
    );
  };

  useEffect(() => {
    if (getMuverConnectedMember?.data) {
      setMatchingVenddorList(getMuverConnectedMember?.data);
    }
  }, [getMuverConnectedMember?.data]);

  const searchVendor = (text: any) => {
    let newBestMatchVenddorList = cloneDeep(getMuverConnectedMember?.data);
    setSearch(text);
    if (text) {
      const newarray = newBestMatchVenddorList.filter((item: any) => {
        const itemData = item?.firstName
          ? item?.firstName.toUpperCase()
          : ''.toUpperCase();
        const lastNameSearch = item?.lastName
          ? item?.lastName.toUpperCase()
          : ''.toUpperCase();
        const textData = text?.toUpperCase();
        return itemData.includes(textData) + lastNameSearch.includes(textData);
      });

      if (newarray?.length > 0) {
        setMatchingVenddorList(newarray);
      } else {
        setMatchingVenddorList(newarray);
      }
    } else {
      setMatchingVenddorList(newBestMatchVenddorList);
    }
  };
  const clearData = () => {
    dispatch(UserActions.getMuverConnectedMemberSuccess(null));
  };

  useEffect(() => {
    let data = {
      pageSize: 1000,
      pageNumber: 1,
      searchFilter: {userId: user?.userId},
    };
    if (user?.roleId === UserRole?.venddor) {
      dispatch(UserActions.getMuverConnectedMemberRequest(data));
    }
    return clearData;
  }, []);

  const onPressToShowAllAssociatedMember = () => {
    navigation.navigate(ROUTE.ASSOCIATEDMEMEBER, {
      screen: ROUTE.ASSOCIATEDMEMBERLIST,
    });
  };

  return (
    <View style={styles.container}>
      {
        <AvoideKeyBoard>
          {!type && (
            <View style={styles?.mainViewOfConnectedMember}>
              <Text style={[styles.title, titleStyle]}>
                {getMuverConnectedMember?.totalItems > 1
                  ? `Connected Member${
                      getMuverConnectedMember?.totalItems > 1
                        ? 's' + ' ' + `(${getMuverConnectedMember?.totalItems})`
                        : ''
                    }`
                  : user?.roleId === UserRole?.venddealler
                  ? 'Connected Venddors'
                  : 'Connected Member'}
              </Text>
              {getMuverConnectedMember?.data &&
                getMuverConnectedMember?.totalItems > 4 && (
                  <TouchableOpacity onPress={onPressToShowAllAssociatedMember}>
                    <Text style={styles?.ViewAllTextStyle}>View All</Text>
                  </TouchableOpacity>
                )}
            </View>
          )}
          {type ? (
            <TextInput
              placeholder={'Search Members'}
              placeholderTextColor={Colors.white}
              style={styles.textInputView}
              onChangeText={searchVendor}
            />
          ) : null}
          {getMuverConnectedMember?.loading ? (
            !type ? (
              <ReviewsLoader type={type} Length={1} />
            ) : (
              <ConnectedMemberLoader type={type} Length={1} />
            )
          ) : (
            <FlatList
              showsVerticalScrollIndicator={false}
              data={
                !type
                  ? matchingVenddorList.slice(0, 4)
                  : matchingVenddorList || []
              }
              scrollEnabled={true}
              horizontal={!type}
              contentContainerStyle={[
                styles.contentContainerStyle,
                type && styles?.flatlistViewFromListing,
              ]}
              showsHorizontalScrollIndicator={false}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
              ListEmptyComponent={
                <EmptyScreenMessage
                  detailsStyle={styles.textWrapperStyle}
                  message={{
                    details:
                      user?.roleId === UserRole?.venddealler
                        ? 'You are not connected to any venddors'
                        : matchingVenddorList
                        ? `You are not connected to any ${search} members`
                        : '',
                  }}
                />
              }
            />
          )}
        </AvoideKeyBoard>
      }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(88),
    alignSelf: 'center',
  },
  textWrapperStyle: {
    width: responsiveWidth(88),
    marginLeft: responsiveWidth(2),
    marginBottom: responsiveHeight(18),
    textAlign: 'left',
  },
  mainViewOfConnectedMember: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ViewAllTextStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(0.5),
  },

  title: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    marginTop: '15%',
    marginBottom: '10%',
  },
  contentContainerStyle: {
    marginTop: responsiveHeight(3.5),
    bottom: responsiveHeight(3),
    alignSelf: 'center',
  },
  flatlistViewFromListing: {
    alignSelf: 'flex-start',
  },
  textInputView: {
    width: '100%',
    alignSelf: 'center',
    marginTop: responsiveHeight(1),
    backgroundColor: Colors?.optionsView,
    borderWidth: 1,
    height: responsiveHeight(5.5),
    borderColor: Colors.dimWhite,
    ...BORDERRADIUSNew,
  },
});

export default ConnectedMember;
