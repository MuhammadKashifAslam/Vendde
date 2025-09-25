import React, {useEffect, useState} from 'react';
import {StyleSheet} from 'react-native';
import {useSelector} from 'react-redux';
import {MyCarsButtonsRow} from '..';
import {FunnelTypes, navigation} from '../../Constants';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {catchError, getCommaSeparatedValue} from '../../Utilities';

export interface Props {
  items?: any;
  type?: any;
  length?: any;
  loading?: any;
  userRoleId?: any;
  price: any;
}
const MuverButtonSimple: React.FC<Props> = ({
  items,
  type,
  length,
  price,
  userRoleId,
}) => {
  const setSelectedMemberPipeline = useSelector(
    (state: IState) => state?.pipeline?.setSelectedMemberPipeline
  );
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const [list, setList] = useState([]);
  const goToDeal = () => {
    if (!items?.orderFunnel?.agreement?.isDealerApproved) {
      navigation.navigate(ROUTE?.CLAIMDEAL, {
        pipelineItem: items,
        type: setSelectedMemberPipeline?.type,
        length: length,
        dealType: type,
        isDelist: false,
        userId: userId,
        price: price,
      });
    } else {
      catchError(
        "The Deal can't be " +
          (items?.dealerId ? 'Released' : 'Claimed') +
          ' at this stage'
      );
    }
  };
  useEffect(() => {
    let trade = items?.garageItem?.garageValuation?.tradeInEstimatedPrice;
    let funnelType = items?.orderFunnel?.orderFunnelTypeId;
    let dealerEstPrice = items?.orderFunnel?.agreement?.dealerEstimatedPrice;
    let buyerEstPrice = items?.orderFunnel?.agreement?.buyerEstimatedPrice;
    let sellEstPrice = items?.garageItem?.garageValuation?.sellEstimatedPrice;
    let consignEstPrice =
      items?.garageItem?.garageValuation?.consignEstimatedPrice;
    let sell =
      funnelType === FunnelTypes.Sell
        ? dealerEstPrice
          ? dealerEstPrice
          : buyerEstPrice
          ? buyerEstPrice
          : sellEstPrice
        : sellEstPrice;
    let consign =
      funnelType === FunnelTypes.Consign
        ? dealerEstPrice
          ? dealerEstPrice
          : buyerEstPrice
          ? buyerEstPrice
          : consignEstPrice
        : consignEstPrice;
    let List =
      funnelType === FunnelTypes.Sell || funnelType === FunnelTypes.Consign
        ? [
            {
              id: 1,
              disable: true,
              title: `SELL ${
                sell && funnelType === FunnelTypes.Sell
                  ? ' $' + getCommaSeparatedValue(sell)
                  : ''
              }`,
              color:
                funnelType === FunnelTypes.Sell
                  ? Colors?.primaryButton
                  : 'Grey',
            },
            {
              id: 0,
              title: `Trade ${
                trade &&
                (funnelType === FunnelTypes.Purchase ||
                  funnelType === FunnelTypes.Trade)
                  ? ' $' + getCommaSeparatedValue(trade)
                  : ''
              }`,
              disable: true,
              color:
                funnelType === FunnelTypes.Purchase
                  ? Colors?.primaryButton
                  : 'Grey',
            },
            {
              id: 2,
              disable: true,
              title: `CONSIGN ${
                consign && funnelType === FunnelTypes.Consign
                  ? ' $' + getCommaSeparatedValue(consign)
                  : ''
              }`,
              color:
                funnelType === FunnelTypes.Consign
                  ? Colors?.primaryButton
                  : 'Grey',
            },
          ]
        : [];
    if (userRoleId !== 2 && !items?.orderFunnel?.agreement?.isDealerApproved) {
      List.push({
        id: 3,
        onPress: goToDeal,
        title: items?.dealerId ? 'RELEASE DEAL' : 'CLAIM DEAL',
        style: styles.releaseDeal,
      });
    }
    if (items?.orderFunnel?.agreement?.dealStatus === 6) {
      List.push({
        id: 4,
        title:
          items?.orderFunnel?.agreement?.dealStatus === 6 && 'Deal Cancelled',
        style: styles.releaseDeal,
      });
    }
    setList(List);
  }, [items]);
  return (
    <MyCarsButtonsRow
      style={styles.listStyle}
      type="vertical"
      data={list}
      newDesign={false}
    />
  );
};

const styles = StyleSheet.create({
  listStyle: {
    backgroundColor: Colors.skeletonBackground,
    borderBottomWidth: 1,
    marginTop: 0,
  },

  releaseDeal: {
    marginTop: '10%',
  },
});

export default MuverButtonSimple;
