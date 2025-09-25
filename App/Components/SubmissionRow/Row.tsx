import React, {useState, useEffect} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {DatePicker, PickerCustom, TextInput} from '../../Components';
import {FONT_SIZE, newDateFormat} from '../../Constants';
import {EditIcon} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';
import CheckBox from '../CheckBox/CheckBox';

export interface Props {
  isDolar?: any;
  index?: any;
  isPercentage?: any;
  isDate?: any;
  size?: any;
  onChangeText?: any;
  isTextInput?: any;
  userType?: any;
  isPicker?: any;
  list?: any;
  text?: any;
  onPressCheck?: any;
  priceValue?: any;
  switchExcemption?: any;
  onOpenModal?: any;
  disabled?: any;
  isNumber?: any;
  height?: any;
  approved?: any;
  isCheck?: any;
  focus?: any;
  type?: any;
  inputLength?: any;
  pickerContainerStyle?: StyleProp<ViewStyle>;
  disabledCheck?: boolean;
  disabledInput?: boolean;
  key?: any;
  minimumDate?: any;
  maximumDate?: any;
}
const SubmissionRow: React.FC<Props> = ({
  isDolar,
  index,
  maximumDate,
  disabledInput,
  disabledCheck,
  isPercentage,
  isDate,
  size,
  isNumber,
  inputLength,
  onChangeText,
  isTextInput,
  userType,
  isPicker,
  list,
  text,
  onPressCheck,
  priceValue,
  switchExcemption,
  onOpenModal,
  disabled,
  height,
  approved,
  isCheck,
  type,
  pickerContainerStyle,
}) => {
  const [date, setDate] = useState(
    priceValue ? new Date(priceValue) : new Date()
  );
  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);
  const [isExemptionCheck, setIsExemptionCheck] = useState(false);
  const [done, setdone] = useState(approved);
  const [val, setVal] = useState(priceValue);
  const [pendingOrApprove, setpendingOrApprove] = useState([
    {
      id: 1,
      name: 'pending',
    },
    {
      id: 2,
      name: 'Approve',
    },
  ]);

  useEffect(() => {
    if (text === 'Date Funded') {
      setDate(priceValue ? new Date(priceValue) : new Date());
    }
    setVal(priceValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priceValue]);
  const changeDate = (val: any) => {
    setDate(val);
    onChangeText(val, text);
  };
  const openModal = () => {
    if (
      text === 'Chosen Extras + Prot. Plans' ||
      text === 'Cosmetic Repairs' ||
      text === 'Essentials'
    ) {
      onOpenModal(text);
    }
  };
  const setExcemption = () => {
    setIsExemptionCheck(!isExemptionCheck);
    setTimeout(() => {
      switchExcemption(!isExemptionCheck);
    }, 100);
  };
  const pressedCircle = (id: any) => {
    if (pendingOrApprove[0].id === id) {
      onPressCheck(index, false);
      setdone(false);
    } else if (pendingOrApprove[1].id === id) {
      onPressCheck(index, true);
      setdone(true);
    }
  };
  let editText =
    (text === 'Chosen Extras + Prot. Plans' ||
      text === 'Trade Valuation' ||
      text === 'Cosmetic Repairs' ||
      text === 'Essentials') &&
    userType === 2 &&
    height !== 3.5 &&
    !isCheck
      ? true
      : false;
  let isExcemption = text === 'Exemption' && !isCheck ? true : false;
  return (
    <View
      style={[styles.MainViewofPayment, {height: responsiveFontSize(height)}]}>
      <Text
        style={[
          styles.TextStyle,
          {color: disabledCheck ? Colors.lightText : Colors.white},
        ]}>
        {text + '   '}
      </Text>
      <>
        {isExcemption ? (
          <CheckBox
            disabled={true}
            checkboxStyle={styles?.checkBoxStyle}
            checked={isExemptionCheck}
            onPress={() => setExcemption()}
            style={styles.check}
          />
        ) : (
          text === 'Exemption ' && (
            <CheckBox
              checkboxStyle={[styles?.checkBoxStyle]}
              disabled={true}
              // checked={isExemptionCheck}
              onPress={() => setExcemption()}
              style={styles.exemptionCheckBox}
            />
          )
        )}
        {isPicker ? (
          <PickerCustom
            disabled={disabled}
            style={{
              height: responsiveFontSize(height - 0.5),
              width: responsiveWidth(size),
            }}
            value={priceValue}
            headingStyle={{paddingLeft: 0}}
            options={list?.length ? list : []}
            onOptionSelect={(val) => {
              onChangeText(val, text);
            }}
            containerStyle={pickerContainerStyle}
          />
        ) : isTextInput ? (
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.icon}>
              {isDolar ? '$' : isPercentage ? ' %' : ''}
            </Text>
            <TextInput
              value={
                text === 'Cash On Delivery' || text === 'Bank Reserve'
                  ? `${getCommaSeparatedValue(val)}`
                  : val + ''
              }
              keyboardType={
                isNumber || text === 'Bank Reserve' ? 'number-pad' : 'default'
              }
              maxLength={
                text === 'Loan Account #' ? 10 : inputLength ? inputLength : 100
              }
              onChangeText={(val) => {
                if (index !== 2) setVal(val);
                onChangeText(val, text);
              }}
              {...(index === 2 ? {type: 'PriceInput'} : null)}
              disabled={disabledInput}
              placeholderTextColor={Colors.white}
              style={[styles.textInputView, {width: responsiveWidth(size)}]}
            />
          </View>
        ) : (
          <View style={{flexDirection: 'row'}}>
            {!isCheck && type !== 'approval' && (
              <Text style={styles.icon}>
                {/* {isDolar ? ' $' : isPercentage ? ' %' : ''} */}
              </Text>
            )}
            {isDate ? (
              <DatePicker
                placeHolder={'12/02/2020'}
                selectedDate={date}
                disabled={disabledInput}
                style={[styles.datePicker]}
                onPressSave={changeDate}
                {...(text === 'Date Funded' || text === 'Payment Date'
                  ? {minimumDate: new Date()}
                  : null)}
                maximumDate={maximumDate}>
                <Text
                  style={[
                    styles.textInputViewModify,
                    !disabledInput && styles.textInputViewEdit,
                    {
                      color: disabledInput
                        ? Colors.white
                        : Colors.primaryButtonLight,
                    },
                  ]}>
                  {newDateFormat(date)
                    ? newDateFormat(date)
                    : newDateFormat(priceValue)}
                </Text>
              </DatePicker>
            ) : (
              <Text
                style={[
                  styles.textInputViewModify,
                  {
                    width: responsiveWidth(38),
                    marginTop: responsiveHeight(0.5),
                    color:
                      text === 'Profit'
                        ? Colors.paratColor
                        : disabledCheck
                        ? Colors.lightText
                        : Colors.white,
                  },
                ]}>
                {priceValue === '-1'
                  ? ''
                  : typeof priceValue === 'string'
                  ? priceValue
                  : isDolar
                  ? '$' + getCommaSeparatedValue(priceValue, true, 2) + ''
                  : isPercentage
                  ? getCommaSeparatedValue(priceValue, true, 2) + '%' + ''
                  : priceValue + ''}
                {''}
                {editText && (
                  <TouchableOpacity onPress={openModal}>
                    <EditIcon
                      height={responsiveFontSize(1.5)}
                      width={responsiveFontSize(1.5)}
                      fill={Colors.white}
                    />
                  </TouchableOpacity>
                )}
              </Text>
            )}

            {type && (
              <View style={styles.checkView}>
                {isCheck && (
                  <View style={styles.checkInnerView}>
                    {done != null && (
                      <>
                        <TouchableOpacity
                          disabled={disabledCheck}
                          onPress={() => {
                            pressedCircle(1);
                          }}
                          style={[
                            styles.RadioButton,
                            !done
                              ? {backgroundColor: Colors.lightYellow}
                              : null,
                          ]}
                        />
                        <TouchableOpacity
                          disabled={disabledCheck}
                          onPress={() => {
                            pressedCircle(2);
                          }}
                          style={[
                            styles.RadioButton,
                            done
                              ? {
                                  backgroundColor:
                                    disabledCheck && roleId === 3
                                      ? Colors.secondaryLight
                                      : Colors.paratColor,
                                }
                              : null,
                          ]}
                        />
                      </>
                    )}
                  </View>
                )}
              </View>
            )}
          </View>
        )}
      </>
    </View>
  );
};

const styles = StyleSheet.create({
  MainViewofPayment: {
    flexDirection: 'row',
    alignItems: 'center',
    height: responsiveFontSize(4),
    alignSelf: 'center',
    width: '90%',
  },
  TextStyle: {
    color: Colors.white,
    flex: 1,
    zIndex: 2,
    fontSize: FONT_SIZE.medium,
  },
  checkView: {
    width: responsiveWidth(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  checkInnerView: {
    width: responsiveWidth(14),
    marginLeft: responsiveWidth(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  datePicker: {
    width: responsiveWidth(35),
    alignItems: 'flex-end',
  },
  textInputViewModify: {
    fontSize: FONT_SIZE.medium,
    width: responsiveWidth(42),
    textAlign: 'right',
    color: Colors.white,
  },
  textInputViewEdit: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.optionsView,
    ...BORDERRADIUS,
    fontSize: FONT_SIZE.medium,
    alignSelf: 'center',
    width: responsiveWidth(44),
    height: responsiveFontSize(4.5),
    padding: responsiveFontSize(1.3),
    marginRight: 0,
  },
  RadioButton: {
    width: responsiveFontSize(2.8),
    height: responsiveFontSize(2.8),
    backgroundColor: Colors.darkBlack,
    borderWidth: 1,
    alignSelf: 'center',
    borderColor: Colors?.greyText,
    borderRadius: responsiveFontSize(2),
    justifyContent: 'center',
  },
  checkBoxStyle: {
    height: responsiveFontSize(3.5),
    width: responsiveFontSize(3.5),
    marginRight: responsiveWidth(2),
  },
  icon: {
    fontSize: FONT_SIZE.medium,
    width: responsiveWidth(5),
    alignSelf: 'center',
    fontFamily: Fonts.bold,
    color: Colors.white,
  },
  check: {
    position: 'absolute',
    zIndex: 10,
    alignSelf: 'flex-end',
    right: 0,
  },
  exemptionCheckBox: {
    position: 'absolute',
    zIndex: 10,
    right: responsiveWidth(-2),
  },
  picker: {
    width: responsiveWidth(45),
    height: responsiveFontSize(4.5),
  },
  textInputView: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.optionsView,
    ...BORDERRADIUS,
    fontSize: FONT_SIZE.medium,
    padding: 0,
    width: responsiveWidth(45),
    height: responsiveFontSize(4.5),
  },
});

export default SubmissionRow;
