import React, {useState, useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import ItemContainer from '../ItemContainer/ItemContainer';
import {Equifax, Flinks, OnFido} from '../../Components';
import {ROUTE} from '../../Navigation/RouteNames';

interface Props {
  previousData: any;
  From: any;
  navigation: any;
}

const MemberAccountAndAuth: React.FC<Props> = ({
  previousData,
  From,
  from,
  navigation,
}) => {
  const [numberOfAccounts, setNumberOfAccounts] = useState(0);
  const [memberOnfidoClear, setOnfidoMemberClear] = useState(false);
  const [resultType, setResultType] = useState('');

  const setFlinksStatus = (data) => {
    setNumberOfAccounts(data?.numberOfAccounts);
  };
  const onFidoResult = (data) => {
    setOnfidoMemberClear(data?.result?.isVerified);
    setResultType(data?.result?.resultType);
  };
  return (
    <View style={styles.container}>
      <View style={styles?.dataContainer}>
        <ItemContainer style={styles.itemContainer}>
          <Equifax
            descriptionStyle={styles?.descriptionStyle}
            titleStyle={styles?.titleStyle}
            bgColor={'#2C2A31'}
            connectedMemberId={previousData?.userId}
            navigation={navigation}
            from={from}
            type={From === ROUTE?.ASSOCIATEDMEMBERDETAIL ? 'meter' : null}
          />
        </ItemContainer>
      </View>
      <View style={styles?.dataContainer}>
        <ItemContainer
          descriptionStyle={styles?.descriptionStyle}
          titleStyle={styles?.titleStyle}
          title={'Payment Information'}
          description={
            'Safely link your financial institution to Vendde for faster and more convenient transactions.'
          }>
          {previousData && From === ROUTE?.ASSOCIATEDMEMBERDETAIL ? (
            <>
              <Flinks
                setFlinksStatus={setFlinksStatus}
                from={'pipeLine'}
                width={responsiveFontSize(7)}
                height={responsiveFontSize(7)}
                color={'white'}
                data={previousData}
              />
              <Text style={styles.noOfAccounts}>
                <Text style={styles.noOfAccountConnected}>
                  {numberOfAccounts}
                </Text>{' '}
                account
                {`${numberOfAccounts > 1 ? 's ' : ' '}`}
                connected
              </Text>
            </>
          ) : (
            <Flinks type="deactivate" />
          )}
        </ItemContainer>
      </View>

      <View style={styles?.dataContainer}>
        {previousData?.userId && From === ROUTE?.ASSOCIATEDMEMBERDETAIL ? (
          <>
            <OnFido
              isDisabled
              memberData={previousData?.userId}
              type={'pipeLine'}
              onFidoResult={onFidoResult}
            />
            <Text style={styles?.textStyle}>
              {memberOnfidoClear
                ? resultType === 'rejected'
                  ? `Identity Verification - Rejected`
                  : `Identity Verification - Clear` ||
                    'Identity Verification - Clear'
                : 'Identity Verification - Not Verified '}
            </Text>
          </>
        ) : (
          <OnFido
            titleStyle={styles?.titleStyle}
            descriptionStyle={styles?.descriptionStyle}
          />
        )}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  dataContainer: {
    zIndex: 5,
    marginTop: responsiveHeight(1.5),
    backgroundColor: '#2C2A31',
    borderRadius: responsiveFontSize(2),
    width: responsiveWidth(96),
    padding: responsiveWidth(7),
    alignSelf: 'center',
  },
  itemContainer: {
    paddingBottom: responsiveHeight(0),
  },
  descriptionStyle: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
  },
  titleStyle: {
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts?.bold,
    marginLeft: -responsiveWidth(2),
  },
  noOfAccounts: {
    color: 'white',
    fontFamily: Fonts.light,
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
  },
  noOfAccountConnected: {
    color: Colors.lightYellow,
    fontFamily: Fonts.light,
    textDecorationLine: 'underline',
    fontSize: FONT_SIZE.small,
  },
  textStyle: {
    color: Colors.flinksConnectedColor,
    fontSize: FONT_SIZE.extraSmall,
    marginTop: responsiveHeight(1),
    textTransform: 'uppercase',
    textAlign: 'right',
    fontFamily: Fonts.bold,
  },
});

export default MemberAccountAndAuth;
