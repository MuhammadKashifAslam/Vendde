import React, {useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Header, Image, Separator, TextInput} from '../../Components';
import EmptyScreenMessage from '../../Components/EmptyListMessage/EmptyListMessage';
import {FONT_SIZE} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew, LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {cloneDeep, getTimeDifference} from '../../Utilities';

interface Props {}

const AssociatedMemberList: React.FC<Props> = ({navigation}) => {
  const getMuverConnectedMember = useSelector(
    (state: IState) => state.user.getMuverConnectedMember
  );
  const user = useSelector((state: IState) => state.user.user);
  const [search, setSearch] = useState('');
  const [newBestMatchVenddorList, setNewBestMatchVenddorList] = useState([]);
  const isListOnEnd = useRef(false);
  const dispatch = useDispatch();
  let data = {
    pageSize: 1000,
    pageNumber: 1,
    searchFilter: {userId: user?.userId},
  };

  const keyExtractor = (item, index) => index.toString();

  // const onScrollBegin = () => {
  //   isListOnEnd.current = false;
  // };

  useEffect(() => {
    if (getMuverConnectedMember?.data) {
      setNewBestMatchVenddorList(getMuverConnectedMember?.data);
    }
  }, [getMuverConnectedMember?.data]);

  useEffect(() => {
    dispatch(UserActions.getMuverConnectedMemberRequest(data));
  }, []);

  // const onEndReached = ({distanceFromEnd}) => {
  //   if (
  //     distanceFromEnd <= 0 ||
  //     isListOnEnd.current ||
  //     getMuverConnectedMember?.loading ||
  //     getMuverConnectedMember?.paginationLoading ||
  //     getMuverConnectedMember?.noMoreData
  //   )
  //     return;

  //   let applyThis = cloneDeep(data);
  //   applyThis.pageNumber = applyThis.pageNumber + 1;
  //   dispatch(UserActions.getMuverConnectedMemberRequest(applyThis, true));
  //   isListOnEnd.current = true;
  // };

  const searchMember = (text) => {
    let newBestMatchVenddorList = cloneDeep(getMuverConnectedMember?.data);
    setSearch(text);
    if (text) {
      const newarray = newBestMatchVenddorList.filter((item) => {
        const itemData = item?.name
          ? item?.name.toUpperCase()
          : ''.toUpperCase();
        const textData = text?.toUpperCase();
        return itemData.includes(textData);
      });

      if (newarray?.length > 0) {
        setNewBestMatchVenddorList(newarray);
      } else {
        setNewBestMatchVenddorList(newarray);
      }
    } else {
      setNewBestMatchVenddorList(newBestMatchVenddorList);
    }
  };

  const onPressToShowDetail = (item) => {
    navigation.navigate(ROUTE?.ASSOCIATEDMEMEBER, {
      screen: ROUTE?.ASSOCIATEDMEMBERDETAIL,
      params: {data: item},
    });
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity onPress={() => onPressToShowDetail(item)}>
        <View style={styles?.designMainView}>
          <Image
            style={styles.cardImage}
            circular
            size={responsiveFontSize(6)}
            resizeMethod={'scale'}
            source={{uri: item?.imageUrl ? item?.imageUrl : ''}}
            placeHolderType={'User'}
          />
          <Text style={styles?.userNameStyle}>
            {item?.name ? item?.name : ''}
          </Text>
          <Text style={[styles?.userNameStyle, styles?.lastActiveStyle]}>
            {item?.lastLoginDate ? getTimeDifference(item?.lastLoginDate) : ''}
          </Text>
        </View>
        <Separator style={styles.separator} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'My Profile'}
        onBackPress={navigation.goBack}
        style={styles?.headerStyle}
      />
      <TextInput
        value={search}
        placeholder={'Search by member name'}
        placeholderTextColor={Colors.placeholderColor}
        style={styles.textInputView}
        onChangeText={searchMember}
      />
      <View style={styles?.listView}>
        <Text style={styles?.textStyle}>Name</Text>
        <Text style={[styles?.textStyle, styles?.viewActive]}>Last Active</Text>
      </View>
      <Separator style={styles.separator} />

      <FlatList
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles?.flatlistStyle}
        data={newBestMatchVenddorList || []}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        // onEndReached={onEndReached}
        // onMomentumScrollBegin={onScrollBegin}
        // onEndReachedThreshold={0.1}
        ListEmptyComponent={
          <EmptyScreenMessage
            textWraperStyle={styles.textWrapperStyle}
            message={{
              details:
                newBestMatchVenddorList?.length === 0
                  ? `${search} member not found.`
                  : null,
            }}
          />
        }
        // ListFooterComponent={
        //   <FooterComponent
        //     loading={getMuverConnectedMember?.loading}
        //     loaderComponent={<VenddeLessonPlaceholder type={'Module'} />}
        //     haveNoMoreData={getMuverConnectedMember?.noMoreData}
        //     lessItemThanPageSize={data?.pageNumber > 1}
        //     dataSize={getMuverConnectedMember?.data?.length}
        //   />
        // }
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.interestedMemberButton,
  },
  textInputView: {
    width: '92%',
    height: responsiveHeight(6.5),
    alignSelf: 'center',
    marginVertical: '6%',
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors?.transparent,
    borderColor: Colors.optionsView,
    ...BORDERRADIUSNew,
  },
  headerStyle: {
    backgroundColor: Colors.settingHeader,
  },
  cardImage: {},
  listView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: responsiveFontSize(0.5),
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginTop: responsiveHeight(1),
  },
  viewActive: {
    textAlign: 'right',
    paddingLeft: 0,
  },
  flatlistStyle: {
    ...LISTPADDINGBOTTOM,
  },
  textStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    flex: 1,
    paddingLeft: responsiveWidth(15),
  },
  separator: {
    width: responsiveWidth(94),
    alignSelf: 'center',
  },
  designMainView: {
    flexDirection: 'row',
    flex: 1,
    padding: responsiveFontSize(1),
    justifyContent: 'center',
    width: responsiveWidth(96),
    alignSelf: 'center',
  },
  userNameStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    flex: 1,
    paddingLeft: responsiveWidth(5),
    alignSelf: 'center',
  },
  lastActiveStyle: {
    textAlign: 'right',
    paddingRight: responsiveWidth(2),
  },
});

export default AssociatedMemberList;
