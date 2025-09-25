import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  Button,
  CancelOrderRequest,
  Loader,
  Modal,
  PickerCustom,
} from '../../../Components';
import {FONT_SIZE, CLASSLIST} from '../../../Constants';
import {CheckGreen, OpenNew, UnCheck} from '../../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../../Themes';
import {getCommaSeparatedValue} from '../../../Utilities';

export interface Props {
  userType: any;
  item: any;
  deal: any;
  status: any;
  disable: any;
  listVehicle: any;
  changeStep: any;
  selectedItem: any;
  filter: any;
  orderFunnelId: any;
  agreement: any;
  roleId: any;
  loader: any;
  ValueMyVehicle: any;
  isAgency: any;
}
const StepComponent: React.FC<Props> = ({
  userType,
  item,
  deal,
  status,
  disable,
  listVehicle,
  changeStep,
  selectedItem,
  filter,
  orderFunnelId,
  agreement,
  loader,
  ValueMyVehicle,
  isAgency,
}) => {
  const [selectedClass, setselectedClass] = useState(1);
  const [modalVisible, setmodalVisible] = useState(false);
  const renderStep = (item: any) => {
    let Check = item?.value ? CheckGreen : UnCheck;
    return (
      <View style={[styles.container, styles.container2]}>
        <Text style={styles.textLeft}>{item?.title}</Text>
        {item?.isCheck ? (
          <View style={styles.dateView}>
            <Check
              height={FONT_SIZE.large}
              width={FONT_SIZE.large}
              fill={'red'}
              color={'red'}
            />
          </View>
        ) : (
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.dollar}>{'$'}</Text>
            <Text style={styles.textRight}>
              {item?.value > 0
                ? getCommaSeparatedValue(item?.value)
                : item?.value}
            </Text>
          </View>
        )}
      </View>
    );
  };
  const ListCar = () => {
    listVehicle(selectedClass);
  };
  const closeModal = () => {
    setmodalVisible(false);
  };
  /////////////MAIN RENDER/////////
  return (
    <View style={styles.mainContainer}>
      {item.map(renderStep)}
      {userType === 3 && (
        <View>
          {selectedItem?.dealerId &&
            !isAgency &&
            agreement?.dealStatus !== 3 && (
              <Button
                Icon={OpenNew}
                onPress={() => {
                  ValueMyVehicle();
                }}
                title={'Approval'}
                style={styles.btn}
              />
            )}

          {loader ? (
            <Loader style={styles.loader} loading={true} />
          ) : disable && deal === 3 && status === 3 ? (
            <>
              <View
                style={[styles.pickerRow, {justifyContent: 'space-between'}]}>
                <Text style={[styles.textLeft, styles.vehicleClass]}>
                  {'Vehicle Class'}
                </Text>
                <PickerCustom
                  style={[styles.picker]}
                  value={CLASSLIST[0].name}
                  options={CLASSLIST}
                  dropDownViewStyle={{backgroundColor: Colors.placeHolder}}
                  onOptionSelect={(val: any) => {
                    setselectedClass(val.id);
                  }}
                  containerStyle={{flex: 1}}
                />
              </View>
              <Button
                onPress={ListCar}
                disabled={disable && status === 3 ? false : true}
                title={'List Vehicle'}
                style={[
                  styles.btn,
                  styles.btnList,
                  {
                    backgroundColor: disable
                      ? Colors.lightOrange
                      : Colors.optionsView,
                  },
                ]}
              />
            </>
          ) : null}
        </View>
      )}

      {userType === 3 &&
        status <= 3 &&
        deal === 2 &&
        agreement?.isSellerApproved &&
        agreement?.isDealerApproved &&
        agreement?.isBuyerApproved &&
        !loader && (
          <Button
            onPress={() => {
              changeStep && changeStep(4);
            }}
            disabled={
              userType === 3 &&
              status <= 3 &&
              agreement?.isSellerApproved &&
              agreement?.isDealerApproved &&
              agreement?.isBuyerApproved
                ? false
                : true
            }
            title={'Approve Sell Deal'}
            style={[styles.btn, styles.sellBtn]}
          />
        )}
      {agreement?.dealStatus === 3 && userType === 3 && (
        <Button
          onPress={() => {
            setmodalVisible(true);
          }}
          title={'Member Requested To Cancel Order'}
          style={[styles.cancelBtn]}
        />
      )}
      <Modal closeModal={closeModal} visible={modalVisible}>
        <CancelOrderRequest
          closeModal={closeModal}
          roleId={userType}
          orderFunnelId={orderFunnelId}
          filter={filter}
          selectedItem={selectedItem}
          agreement={agreement}
        />
      </Modal>
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  mainContainer: {
    paddingVertical: responsiveFontSize(5),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
    height: responsiveFontSize(10),
    borderColor: Colors.primary,
  },
  container2: {
    height: responsiveFontSize(4.5),
    justifyContent: 'space-between',
    width: responsiveWidth(93),
    alignSelf: 'center',
  },
  flatList: {
    paddingVertical: responsiveFontSize(5),
  },
  picker: {
    height: responsiveFontSize(5),
    width: '100%',
    backgroundColor: Colors.placeHolder,
  },
  dollar: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    textAlign: 'right',
  },
  textRight: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: responsiveWidth(25),
    textAlign: 'right',
  },
  dateView: {
    flexDirection: 'row',
    marginLeft: responsiveWidth(26),
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: responsiveWidth(4),
    height: responsiveFontSize(5),
  },
  textLeft: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: responsiveWidth(60),
  },
  vehicleClass: {
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
    width: responsiveWidth(33),
  },
  sellBtn: {
    backgroundColor: Colors.lightOrange,
  },
  cancelBtn: {
    height: responsiveFontSize(9),
    marginTop: responsiveFontSize(6),
    margin: responsiveWidth(5),
    backgroundColor: Colors.favorite,
  },
  btn: {
    width: responsiveWidth(93),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    marginVertical: responsiveFontSize(5),
    height: responsiveFontSize(7),
  },
  loader: {marginBottom: responsiveFontSize(5)},
  btnList: {
    backgroundColor: Colors.lightOrange,
  },
});

export default StepComponent;
