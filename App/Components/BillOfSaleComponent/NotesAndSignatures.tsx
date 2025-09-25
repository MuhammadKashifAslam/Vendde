import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {
  AggrementCardHeader,
  AggrementSignature,
  Initial,
} from '../../Components';
import {
  BillOfSaleList,
  currentDate,
  FONT_SIZE,
  newDateFormat,
} from '../../Constants';
import {UserData} from '../../Models/UserData';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {cloneDeep, funnelStatus, openLink} from '../../Utilities';

export interface Props {
  inputfieldValue?: any;
  onSaveSign?(): void;
  openRBSheet?(): void;
  user?: UserData;
  Signature?: any;
  getDisabled?(list): void;
  dealerName?: any;
  orderedRequiredDetail?: any;
  sellerName?: any;
  from?: any;
  setDisable?: any;
  type: 'Seller' | 'Purchaser';
  preSelected?: any;
  isIGotThis?: any;
  orderDetail?: any;
}

const NotesAndSignatures: React.FC<Props> = ({
  inputfieldValue,
  preSelected,
  onSaveSign,
  openRBSheet,
  user,
  Signature,
  dealerName,
  orderedRequiredDetail,
  sellerName,
  from,
  setDisable,
  type,
  isIGotThis,
  orderDetail,
}) => {
  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade
  );

  const getAssociatedUser = useSelector(
    (state: IState) => state?.user?.getAssociatedUser
  );

  const [List, setList] = useState([]);

  useEffect(() => {
    setList(
      cloneDeep(
        BillOfSaleList(
          type,
          from === 'Consign'
            ? 'Consign'
            : from === 'Trade'
            ? myVehicleForTrade?.data
              ? 'Trade'
              : 'Purchase'
            : 'Sell',
          // vehicleForTrade?.data?.agreement &&
          funnelStatus(orderedRequiredDetail?.data),
          orderDetail
        )
      )
    );
  }, [preSelected]);
  const [onfidoStatus, setOnfidoStatus] = useState(false);
  const getOnfidoStatus = useSelector(
    (state: IState) => state?.user?.getOnfidoStatus
  );

  const checkOnfidoResult = useSelector(
    (state: IState) => state?.user?.checkOnfidoResult
  );

  useEffect(() => {
    setOnfidoStatus(getOnfidoStatus?.data?.isVerified);
  }, [getOnfidoStatus]);

  const getDisabled = () => {
    if (List) {
      let value = false;
      List.map((item, index) => {
        if (item?.initialShow === false) {
          value = true;
        }
      });
      setDisable ? setDisable(value) : null;
    }
  };

  const onTap = (item) => {
    const newList = List.map((listItem, index) => {
      if (listItem?.id === item?.id) {
        item.initialShow = true;
      }
      return listItem;
    });
    setList([...newList]);
    getDisabled();
  };

  const renderItem = ({item, index}) => {
    const onClickHperLink = () => {
      if (item?.externalLink) {
        openLink(item?.externalLink);
      }
      //openLink('https://www.ontario.ca/laws/statute/02m30');
    };
    return (
      <View style={[styles?.checkboxView, styles?.aggrementView]}>
        {item ? (
          <Text style={[styles?.textStyle]}>
            {item?.id === 0
              ? item?.description?.replace(
                  'Tyler French',
                  user?.firstName?.replace(/^\s+|\s+$/g, '') +
                    ' ' +
                    user?.lastName?.replace(/^\s+|\s+$/g, '')
                )
              : item?.description}
            {item?.id === 1 && !myVehicleForTrade?.data ? (
              from === 'Trade' ? (
                // <TouchableOpacity
                // onPress={item?.id === 1 ? onClickHperLink : () => {}}>
                <Text
                  style={item?.id === 1 ? styles?.linkStyle : {}}
                  onPress={item?.id === 1 ? onClickHperLink : () => {}}>
                  {item?.linkText}
                </Text>
              ) : // {/* </TouchableOpacity> */}
              null
            ) : item?.id === 2 && item?.linkText ? (
              from === 'Trade' ? (
                // <TouchableOpacity
                //   onPress={
                //     item?.id === 2 && myVehicleForTrade?.data
                //       ? onClickHperLink
                //       : onTenDaysTestDrivePressed
                //   }>
                <Text
                  style={item?.id === 2 ? styles?.linkStyle : {}}
                  onPress={onClickHperLink}>
                  {item?.linkText}
                </Text>
              ) : // </TouchableOpacity>
              null
            ) : item?.id === 3 && item?.linkText ? (
              from === 'Trade' ? (
                // <TouchableOpacity onPress={onTenDaysTestDrivePressed}>
                //   {
                <Text
                  style={item?.id === 3 ? styles?.linkStyle : {}}
                  onPress={onClickHperLink}>
                  {item?.linkText}
                </Text>
              ) : //   }
              // </TouchableOpacity>
              null
            ) : item?.id === 4 && !myVehicleForTrade?.data && item?.linkText ? (
              from === 'Trade' ? (
                // <TouchableOpacity
                //   style={styles?.paddingLink}
                //   onPress={NintyDaysWarranty}>
                //   {
                <Text
                  style={item?.id === 4 ? styles?.linkStyle : {}}
                  onPress={onClickHperLink}>
                  {item?.linkText}
                </Text>
              ) : // }
              // </TouchableOpacity>
              null
            ) : item?.id === 5 && item?.linkText ? (
              from === 'Trade' ? (
                // <TouchableOpacity
                //   style={styles?.paddingLink}
                //   onPress={NintyDaysWarranty}>
                //   {
                <Text
                  style={item?.id === 5 ? styles?.linkStyle : {}}
                  onPress={onClickHperLink}>
                  {item?.linkText}
                </Text>
              ) : //   }
              // </TouchableOpacity>
              null
            ) : null}
          </Text>
        ) : null}

        {item && !item?.hideInit ? (
          <Initial
            nameInitial={inputfieldValue ? inputfieldValue : ''}
            showInitial={item?.initialShow}
            onTap={() => onTap(item)}
            tapName={'Initial'}
            initialStyle={styles?.initalStyle}
          />
        ) : null}
      </View>
    );
  };
  const keyExtractor = (item, index) => index.toString();
  return (
    <View style={styles.mainView}>
      <AggrementCardHeader
        title={'Notes & Signature'}
        headerStyle={styles?.headerStyle}
        titleStyle={styles.titleStyle}
      />
      <View style={styles?.singatureView}>
        {List && (
          <>
            <FlatList
              bounces={false}
              showsVerticalScrollIndicator={false}
              data={List || []}
              initialNumToRender={30}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
            />
            <AggrementSignature
              isSignatureAvailable={user?.userSignature}
              onfidoReport={getOnfidoStatus?.data?.isVerified}
              Signature={
                from === 'Trade'
                  ? orderedRequiredDetail?.data?.buyerSignature
                    ? orderedRequiredDetail?.data?.buyerSignature
                    : ''
                  : funnelStatus(orderedRequiredDetail?.data)
                  ? orderedRequiredDetail?.data?.sellerSignature
                    ? orderedRequiredDetail?.data?.sellerSignature
                    : ''
                  : Signature?.signature !== ' '
                  ? Signature?.signature
                  : ' '
              }
              containerStyle={styles?.containerStyle}
              buttonStyle={styles?.buttonStyle}
              SeparatorStyle={styles?.separatorStyle}
              signatureType={'Seller Signature'}
              NameType={`${
                from === 'Sell' || from === 'Consign'
                  ? 'Name'
                  : `Name / OMVIC#
              `
              }`}
              // NameType={'Name'}
              nameStyle={styles?.nameStyle}
              isButtonShow={
                from === 'Sell' || from === 'Consign' ? true : false
              }
              name={
                from === 'Trade'
                  ? sellerName?.replace(/^\s+|\s+$/g, '')
                  : user?.firstName?.replace(/^\s+|\s+$/g, '') +
                    ' ' +
                    user?.lastName?.replace(/^\s+|\s+$/g, '')
              }
              adoptSignature={openRBSheet}
              date={
                from === 'Sell' || from === 'Consign'
                  ? funnelStatus(orderedRequiredDetail?.data)
                    ? orderedRequiredDetail?.data?.sellerSignatureDate
                      ? newDateFormat(
                          orderedRequiredDetail?.data?.sellerSignatureDate
                        )
                      : ''
                    : Signature?.signature !== ''
                    ? newDateFormat(currentDate())
                    : null
                  : orderedRequiredDetail?.data?.buyerSignatureDate
                  ? newDateFormat(
                      orderedRequiredDetail?.data?.buyerSignatureDate
                    )
                  : ''
              }
              loader={checkOnfidoResult?.loading}
            />
            <AggrementSignature
              date={
                from === 'Trade'
                  ? funnelStatus(orderedRequiredDetail?.data)
                    ? orderedRequiredDetail?.data?.sellerSignatureDate
                      ? newDateFormat(
                          orderedRequiredDetail?.data?.sellerSignatureDate
                        )
                      : ''
                    : Signature?.signature !== ''
                    ? newDateFormat(currentDate())
                    : null
                  : orderedRequiredDetail?.data?.buyerSignatureDate
                  ? newDateFormat(
                      orderedRequiredDetail?.data?.buyerSignatureDate
                    )
                  : ''
              }
              // ? orderedRequiredDetail?.data?.isSellerApproved
              // ? orderedRequiredDetail?.data?.sellerSignature
              //   ? orderedRequiredDetail?.data?.sellerSignature
              //   : ''
              // : Signature?.signature !== ' '
              //   ? Signature?.signature
              //   : ' '

              Signature={
                from === 'Trade'
                  ? funnelStatus(orderedRequiredDetail?.data)
                    ? orderedRequiredDetail?.data?.sellerSignature
                      ? orderedRequiredDetail?.data?.sellerSignature
                      : ''
                    : Signature?.signature !== ' '
                    ? Signature?.signature
                    : ' '
                  : orderedRequiredDetail?.data?.buyerSignature
                  ? orderedRequiredDetail?.data?.buyerSignature
                  : ' '
              }
              name={
                !isIGotThis
                  ? from === 'Sell' || from === 'Consign'
                    ? orderedRequiredDetail?.data?.buyerDetail
                      ? orderedRequiredDetail?.data?.buyerDetail
                          ?.provisonalLicenseNumber
                        ? orderedRequiredDetail?.data?.buyerDetail?.firstName?.replace(
                            /^\s+|\s+$/g,
                            ''
                          ) +
                          ' ' +
                          orderedRequiredDetail?.data?.buyerDetail?.lastName?.replace(
                            /^\s+|\s+$/g,
                            ''
                          ) +
                          ' /' +
                          orderedRequiredDetail?.data?.buyerDetail
                            ?.provisonalLicenseNumber
                        : orderedRequiredDetail?.data?.buyerDetail?.firstName?.replace(
                            /^\s+|\s+$/g,
                            ''
                          ) +
                          ' ' +
                          orderedRequiredDetail?.data?.buyerDetail?.lastName?.replace(
                            /^\s+|\s+$/g,
                            ''
                          )
                      : getAssociatedUser?.data
                      ? getAssociatedUser?.data?.firstName?.replace(
                          /^\s+|\s+$/g,
                          ''
                        ) +
                        ' ' +
                        getAssociatedUser?.data?.lastName?.replace(
                          /^\s+|\s+$/g,
                          ''
                        ) +
                        '/ ' +
                        getAssociatedUser?.data?.provisonalLicenseNumber
                      : orderedRequiredDetail?.data?.dealerDetail &&
                        !orderedRequiredDetail?.data?.buyerDetail
                      ? ''
                      : user?.connectedMuver?.firstName?.replace(
                          /^\s+|\s+$/g,
                          ''
                        ) +
                        ' ' +
                        user?.connectedMuver?.lastName?.replace(
                          /^\s+|\s+$/g,
                          ''
                        ) +
                        '/ ' +
                        user?.connectedMuver?.provisonalLicenseNumber
                    : user?.firstName?.replace(/^\s+|\s+$/g, '') +
                      ' ' +
                      user?.lastName?.replace(/^\s+|\s+$/g, '')
                  : ''
              }
              adoptSignature={openRBSheet}
              containerStyle={styles?.containerStyle}
              buttonStyle={styles?.buttonStyle}
              SeparatorStyle={styles?.separatorStyle}
              signatureType={` ${
                from === 'Sell' || from === 'Consign'
                  ? 'Listing Venddor'
                  : 'Buyer Signature'
              }`}
              NameType={`${
                from === 'Sell' || from === 'Consign' ? 'Name / OMVIC #' : ''
              }`}
              isButtonShow={from === 'Trade' ? true : false}
              nameStyle={styles?.nameStyle}
              onfidoReport={getOnfidoStatus?.data?.isVerified}
              isSignatureAvailable={user?.userSignature}
              loader={checkOnfidoResult?.loading}
            />

            <AggrementSignature
              Signature={
                orderedRequiredDetail?.data?.dealerSignature
                  ? orderedRequiredDetail?.data?.dealerSignature
                  : ' ' || ' '
              }
              containerStyle={styles?.containerStyle}
              buttonStyle={styles?.buttonStyle}
              SeparatorStyle={styles?.separatorStyle}
              signatureType={'Dealer Signature'}
              NameType={'Name / OMVIC #'}
              name={
                orderedRequiredDetail?.data?.dealerDetail
                  ? orderedRequiredDetail?.data?.dealerDetail
                      ?.provisonalLicenseNumber
                    ? orderedRequiredDetail?.data?.dealerDetail?.firstName?.replace(
                        /^\s+|\s+$/g,
                        ''
                      ) +
                      ' ' +
                      orderedRequiredDetail?.data?.dealerDetail?.lastName?.replace(
                        /^\s+|\s+$/g,
                        ''
                      ) +
                      ' /' +
                      orderedRequiredDetail?.data?.dealerDetail
                        ?.provisonalLicenseNumber
                    : orderedRequiredDetail?.data?.dealerDetail?.firstName?.replace(
                        /^\s+|\s+$/g,
                        ''
                      ) +
                      ' ' +
                      orderedRequiredDetail?.data?.dealerDetail?.lastName?.replace(
                        /^\s+|\s+$/g,
                        ''
                      )
                  : ' '
              }
              nameStyle={styles?.nameStyle}
              date={
                orderedRequiredDetail?.data?.dealerSignatureDate
                  ? newDateFormat(
                      orderedRequiredDetail?.data?.dealerSignatureDate
                    )
                  : ''
              }
            />
          </>
        )}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    marginTop: responsiveHeight(1),
    marginBottom: responsiveHeight(2),
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    ...BORDERRADIUSNew,
  },
  singatureView: {},
  headerStyle: {
    flex: 0,
  },
  titleStyle: {},
  checkboxView: {
    // flexDirection: 'row',
    marginTop: responsiveHeight(3),
  },
  aggrementView: {
    // justifyContent: 'space-between',
    width: '90%',
    alignSelf: 'center',
  },
  linkStyle: {
    textDecorationLine: 'underline',
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.small,
  },
  textStyle: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    paddingVertical: responsiveHeight(1),
    fontSize: FONT_SIZE.medium,
    width: responsiveWidth(85),
  },
  initalStyle: {
    marginLeft: responsiveWidth(4),
    paddingTop: responsiveHeight(2.5),
    flex: 0.8,
  },
  containerStyle: {
    backgroundColor: Colors?.transparent,
    marginTop: responsiveHeight(5),
  },
  buttonStyle: {
    width: responsiveWidth(25),
    height: responsiveHeight(6),
    alignSelf: 'flex-end',
  },
  paddingLink: {
    paddingLeft: responsiveWidth(1),
  },
  separatorStyle: {flex: 0},
  nameStyle: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.regular,
  },
});

const MemodFuncComponent = React.memo(NotesAndSignatures);

export default MemodFuncComponent;
