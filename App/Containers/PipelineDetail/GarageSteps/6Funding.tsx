import React, {useState} from 'react';

import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {Button, CheckDropDown, DatePicker, Loader} from '../../../Components';
import {PipeLineActions} from '../../../Constants/ActionNames';

import {FONT_SIZE, newDateFormat, PipeLineType} from '../../../Constants';
import {Check} from '../../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../../Themes';
export interface Props {
  deal?: any;
  status?: any;
  item?: any;
  fullItem?: any;
  disabled?: any;
  loader?: any;
  onPressCheckFunding?: any;
  changeStep?: any;
  onPressFundingOpen?: any;
}
const StepComponent: React.FC<Props> = ({
  deal,
  status,
  item,
  disabled,
  fullItem,
  loader,
  onPressCheckFunding,
  changeStep,
  onPressFundingOpen,
}) => {
  const [isLoading, setisLoading] = useState(false);
  const [paymentDate, setPaymentDate] = useState(
    fullItem?.orderFunnel?.agreement?.paymentDate
      ? new Date(fullItem?.orderFunnel?.agreement?.paymentDate)
      : new Date()
  );
  const dispatch = useDispatch();
  const fundDealSell = () => {
    setisLoading(true);
    let fullItemUpdated = {
      ...fullItem,
      type:
        deal === 2 || deal === 3 ? PipeLineType.Garage : PipeLineType.InProcess,
      pipeLineDealStatus: {
        ...item?.pipeLineDealStatus,
        garagePipelineStatusId: deal === 2 ? 6 : 7,
      },
      orderFunnel: {
        ...fullItem?.orderFunnel,
        agreement: {
          ...fullItem?.orderFunnel?.agreement,
          paymentDate: paymentDate,
          modificationType: 'UPDATE-DELIVERY-DETAILS',
        },
      },
    };
    dispatch(
      PipeLineActions.updatePipeLineRequest(
        {},
        fullItemUpdated?.orderFunnel?.agreement,
        {},
        () => {
          changeStep(deal === 2 ? 6 : 7, paymentDate);
          dispatch(PipeLineActions.pipeLineDetailsUpdate(fullItemUpdated));
          setisLoading(false);
        }
      )
    );
  };

  const renderStep = (item: any) => {
    return (
      <CheckDropDown
        style={styles.fundingRow}
        checked={item?.status}
        check={Check}
        text={item?.title}
        item={item}
        onPressCheck={() => onPressCheckFunding(item)}
        onpress={() => onPressFundingOpen(item?.id)}
        dropDown={true}
      />
    );
  };
  /////////////MAIN RENDER/////////
  let statusCheck = deal === 3 ? 6 : 5;
  return (
    <View style={styles.container}>
      <Loader
        fullScreen
        type="positionAbsolute"
        loading={loader || isLoading}
      />
      {item.map(renderStep)}
      <View style={styles.dateRow}>
        <Text style={styles.dateText}>Payment Date :</Text>
        <DatePicker
          placeHolder={'12/02/2020'}
          selectedDate={paymentDate}
          disabled={disabled && status === statusCheck ? false : true}
          onPressSave={(val) => {
            setPaymentDate(val);
          }}
          minimumDate={new Date()}>
          <Text
            style={[
              styles.dateText,
              {
                color:
                  disabled && status === statusCheck
                    ? Colors.primaryButtonLight
                    : Colors.white,
                opacity: disabled && status === statusCheck ? 1 : 0.5,
              },
            ]}>
            {newDateFormat(paymentDate)}
          </Text>
        </DatePicker>
      </View>
      <Button
        onPress={fundDealSell}
        disabled={disabled && status === statusCheck ? false : true}
        titleStyle={{
          color:
            disabled && status === statusCheck
              ? Colors.white
              : Colors.lightText,
        }}
        title={'DEAL FUNDED'}
        style={[
          styles.btn,
          {
            backgroundColor:
              disabled && status === statusCheck
                ? Colors.primaryButton
                : Colors.primaryBorderColor,
          },
        ]}
      />
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.primary},
  fundingRow: {
    backgroundColor: Colors.primary,
  },
  flatList: {
    paddingBottom: responsiveFontSize(3),
  },
  heading: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginHorizontal: responsiveWidth(6),
    width: responsiveWidth(60),
  },
  loader: {marginBottom: responsiveFontSize(5)},
  dateRow: {
    flexDirection: 'row',
    marginTop: responsiveWidth(6),
    marginLeft: responsiveWidth(5),
    width: responsiveWidth(70),
    alignSelf: 'center',
  },
  dateText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZE.small,
  },
  btn: {
    width: responsiveWidth(93),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    marginVertical: responsiveFontSize(5),
    height: responsiveFontSize(7),
  },
});

export default StepComponent;
