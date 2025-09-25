import React, {useEffect, useState} from 'react';
import {FlatList, RefreshControl, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  EmptyScreenMessage,
  Header,
  Loader,
  TextInput,
} from '../../../Components';
import {FONT_SIZE} from '../../../Constants';
import {MuverActions} from '../../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../../Themes/Helpers';
import {cloneDeep, keyExtractor} from '../../../Utilities';
import MuverCard from '../../MyProfile/Info/MuverCard';
export interface Props {
  closeModal(): void;
  GoToBack(): void;
  // navigation: any;
  onSelectMuver(muver: any): void;
}
const VenddorBestMatch: React.FC<Props> = ({onSelectMuver, GoToBack}) => {
  const getBestMatchVenddor = useSelector(
    (state: IState) => state.MuverReview.getBestMatchVenddor
  );
  const dispatch = useDispatch();
  const [search, setSearch] = useState('');

  const [matchingVenddorList, setMatchingVenddorList] = useState([]);
  useEffect(() => {
    let data = {
      searchType: 'SBS',
    };
    dispatch(MuverActions.getBestMatchVenddorRequest(data));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (getBestMatchVenddor?.data) {
      setMatchingVenddorList(getBestMatchVenddor?.data);
    }
  }, [getBestMatchVenddor?.data]);

  const onRefresh = () => {
    setSearch('');
    let data = {
      searchType: 'SBS',
    };
    dispatch(MuverActions.getBestMatchVenddorRequest(data));
  };

  const searchVendor = (text: any) => {
    let newBestMatchVenddorList = cloneDeep(getBestMatchVenddor?.data);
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

  const renderItem = ({item, index}: any) => {
    return (
      <MuverCard
        ratingType={'Rate'}
        onPress={onSelectMuver}
        index={index}
        count={getBestMatchVenddor?.count}
        item={item}
        from={'profile'}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        onBackPress={GoToBack}
        style={styles.header}
        title={'Find A Venddor'}
      />
      <TextInput
        value={search}
        placeholder={'Search Venddor by name'}
        placeholderTextColor={Colors.dimWhite}
        style={styles.textInputView}
        onChangeText={searchVendor}
      />
      <AvoideKeyBoard>
        {getBestMatchVenddor?.loading ? (
          <Loader
            fullScreen
            type="positionAbsolute"
            loading={getBestMatchVenddor?.loading}
          />
        ) : (
          <FlatList
            keyExtractor={keyExtractor}
            contentContainerStyle={LISTPADDINGBOTTOM}
            showsVerticalScrollIndicator={false}
            data={matchingVenddorList}
            refreshControl={
              <RefreshControl
                tintColor={Colors.white}
                colors={[Colors.white]}
                refreshing={getBestMatchVenddor?.loading}
                onRefresh={onRefresh}
              />
            }
            ListEmptyComponent={
              <EmptyScreenMessage
                textWraperStyle={styles.textWrapperStyle}
                message={{
                  details:
                    matchingVenddorList?.length === 0
                      ? `${search} Venddor not found.`
                      : null,
                }}
              />
            }
            renderItem={renderItem}
          />
        )}
      </AvoideKeyBoard>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    width: responsiveWidth(100),
  },
  header: {
    backgroundColor: Colors.primary,
    marginLeft: responsiveWidth(1),
  },
  textWrapperStyle: {
    marginTop: responsiveHeight(20),
  },

  textInputView: {
    width: '90%',
    alignSelf: 'center',
    marginVertical: '6%',
    backgroundColor: Colors?.transparent,
    borderWidth: responsiveFontSize(0.1),
    fontSize: FONT_SIZE?.large,
    borderColor: Colors.primaryBorderColor,
    ...BORDERRADIUSNew,
  },
});

export default VenddorBestMatch;
