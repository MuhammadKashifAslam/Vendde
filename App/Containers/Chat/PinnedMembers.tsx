import React, {useState} from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {FadeIn} from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowButton, Image, SearchBar} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {Search} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

const SIZE = responsiveFontSize(5.5);
export interface Props {
  onSearchMember(value): any;
  onPress(item): any;
  list: any;
  searchMember: any;
  Type: any;
  allowedPin: any;
}

const PinnedMembers: React.FC<Props> = ({
  onSearchMember,
  list,
  searchMember,
  onPress,
  Type,
  allowedPin,
}) => {
  const keyExtractor = (item, index) => index.toString();
  const [searchBarShow, setsearchBarShow] = useState(false);
  const pinedUserIcon = ({item, index}: any) => {
    return (
      <Animated.View entering={FadeIn.delay(index * 100)}>
        {Type === 'subscribed' ? (
          item?.isPinned &&
          item?.isSubscribed &&
          item?.isSubscribedByCurrentUser ? (
            <View style={styles.pinedUserWrapper}>
              <TouchableOpacity
                style={styles.item}
                onPress={() => onPress(item)}>
                <Image
                  circular
                  size={SIZE + 3}
                  placeHolderType={'User'}
                  style={styles.userImage}
                  loaderType={'ActivityIndicator'}
                  source={{uri: item?.imageUrl}}
                />
                <View style={styles.textStyle}>
                  <Text numberOfLines={1} numColumns={0} style={[styles.name]}>
                    {/* {item.firstName} */}
                    {item?.firstName.length > 15
                      ? item?.firstName.substring(0, 15 - 3) + '...'
                      : item?.firstName}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          ) : null
        ) : item?.isPinned ? (
          <View style={styles.pinedUserWrapper}>
            <TouchableOpacity style={styles.item} onPress={() => onPress(item)}>
              <Image
                circular
                size={SIZE + 3}
                placeHolderType={'User'}
                style={styles.userImage}
                loaderType={'ActivityIndicator'}
                source={{uri: item?.imageUrl}}
              />
              <View style={styles.textStyle}>
                <Text numberOfLines={1} numColumns={0} style={styles.name}>
                  {item?.firstName.length > 15
                    ? item?.firstName.substring(0, 15 - 3) + '...'
                    : item?.firstName}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ) : null}
      </Animated.View>
    );
  };

  return (
    <View style={styles.searchMemberListWrapper}>
      {searchBarShow ? (
        <View style={styles.ViewOfEmailInput}>
          <View style={styles.textInputWrapper}>
            <SearchBar
              style={styles.searchBar}
              textInputContainer={styles.textInputContainer}
              textInputStyle={styles.textInput}
              value={searchMember}
              withIcon
              onChangeText={(value) => onSearchMember(value)}
              placeholderTextColor={Colors?.placeholderColor}
              placeholder={'Search by member name '}
            />
          </View>

          <View style={styles.arrowButtonWrapper}>
            <TouchableOpacity
              onPress={() => {
                setsearchBarShow(!searchBarShow);
                onSearchMember('');
              }}>
              <ArrowButton
                type={'left'}
                size={responsiveFontSize(3.5)}
                color={Colors.lightText}
              />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <View style={styles.linearGradientStyle}>
            <TouchableOpacity
              onPress={() => setsearchBarShow(!searchBarShow)}
              style={[styles.userImageWrapper, styles.extraHight]}>
              <View style={[styles.userImageView]}>
                <Search
                  width={FONT_SIZE.x2Large}
                  height={FONT_SIZE.x2Large}
                  color={Colors.white}
                />
              </View>
              <View style={styles.memberNAmeWrapper}>
                <Text style={styles.name}>Search</Text>
              </View>
            </TouchableOpacity>
          </View>
          {allowedPin ? (
            <FlatList
              contentContainerStyle={styles.LISTIPADDINGRight}
              showsHorizontalScrollIndicator={false}
              data={list}
              horizontal
              keyExtractor={keyExtractor}
              renderItem={pinedUserIcon}
            />
          ) : null}
        </>
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pinedUserWrapper: {flex: 1},
  linearGradientStyle: {
    height: responsiveFontSize(10),
    width: responsiveFontSize(12),
    position: 'absolute',
    zIndex: 1,
  },
  textInputContainer: {
    flex: 1,
  },
  textInput: {
    color: Colors.darkText,
    FONT: FONT_SIZE.ms,
  },
  userImageView: {
    height: SIZE + 3,
    width: SIZE + 3,
    borderRadius: responsiveFontSize(10) / 2,
    overflow: 'hidden',
    marginHorizontal: responsiveFontSize(2),
    marginBottom: responsiveFontSize(0.5),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.black,
  },
  memberNAmeWrapper: {alignItems: 'center', justifyContent: 'center'},
  LISTIPADDINGRight: {
    paddingVertical: responsiveFontSize(2),
    paddingLeft: responsiveFontSize(10),
  },
  TextinputView: {
    paddingRight: responsiveWidth(8),
    paddingLeft: responsiveWidth(3),
    height: responsiveFontSize(6),
    width: responsiveWidth(80),
    borderRadius: 50,
    backgroundColor: Colors.black,
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
  },
  searchBar: {
    // width: '80%',
    paddingLeft: responsiveWidth(2),
    alignSelf: 'center',
    // height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginTop: 0,
    marginBottom: 0,
    ...BORDERRADIUSNew,
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveWidth(2),
    flex: 1,
  },
  ViewOfEmailInput: {
    flex: 1,
    paddingVertical: responsiveFontSize(2),
    paddingLeft: responsiveWidth(4),
    paddingRight: responsiveWidth(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchMemberListWrapper: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    height: responsiveFontSize(12),
    // marginTop: responsiveFontSize(0.4),
    paddingLeft: responsiveWidth(4),
  },
  name: {
    color: Colors.white,
    fontSize: FONT_SIZE.extraSmall,
    fontFamily: Fonts.regular,
    alignSelf: 'center',
    textTransform: 'capitalize',
  },
  textStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  userImage: {
    marginBottom: responsiveFontSize(1),
    borderColor: Colors.greyText,
    borderWidth: responsiveFontSize(0.3),
  },
  textInputWrapper: {flex: 1},
  arrowButtonWrapper: {
    justifyContent: 'flex-end',
  },
  extraHight: {height: responsiveFontSize(12)},
  userImageWrapper: {
    alignItems: 'center',
    //Colors.primaryBorderColor
    justifyContent: 'center',
  },
});

export default PinnedMembers;
