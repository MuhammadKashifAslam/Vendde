import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ASYNC_VAR, FONT_SIZE, IOS, navigation} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import Header from './Header';
import {Button, SpeedOMeter} from '../../Components';
import {EquiFax} from '../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../Navigation/RouteNames';
import {useDispatch, useSelector} from 'react-redux';
import {IState} from '../../Models';
import {saveInAsyncStorage} from '../../Utilities';
import {UserActions} from '../../Constants/ActionNames';
export interface Props {}
const Step: React.FC<Props> = ({}) => {
  const dispatch = useDispatch();
  const score = useSelector(
    (state: IState) => state?.user?.getUserAttribute?.data?.eqScore
  );
  const user = useSelector((state: IState) => state?.user?.user);
  return (
    <View style={{flex: 1, backgroundColor: Colors.primaryLight}}>
      <Header />
      <View style={styles.container}>
        <View style={styles.container}>
          <View style={{alignItems: 'center'}}>
            <Text style={styles.subPrime}>
              CREDIT SCORE{' '}
              <Text style={[styles.subPrime, {color: Colors.white}]}>
                PRIME
              </Text>
            </Text>
          </View>
          <SpeedOMeter
            color={Colors.optionsView}
            size={responsiveFontSize(22)}
            speed={score}
          />
        </View>
        <Text style={styles.detail}>
          Thanks for completing your pre-qualification report. You’re now
          eligible for financing through Vendde.
        </Text>
        <Button
          title={'Shop'}
          onPress={() => {
            let finalData = {...user, isPrequalified: true};
            saveInAsyncStorage(ASYNC_VAR.USER, finalData);
            dispatch(UserActions.setUser(finalData));
            dispatch(UserActions.adduserdetailRequest(finalData));
            navigation.navigate(ROUTE.MARKETPLACE);
          }}
          style={[styles.button, {marginTop: responsiveHeight(7)}]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(3),
    alignItems: 'center',
    borderRadius: responsiveWidth(1),
    width: responsiveWidth(90),
    alignSelf: 'center',
    paddingVertical: responsiveHeight(2),
    backgroundColor: Colors.optionsView,
  },
  headerEquifax: {
    backgroundColor: Colors.primaryLight,
  },
  detail: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    width: responsiveWidth(73),

    lineHeight: responsiveHeight(2.8),
    marginTop: responsiveHeight(5),
    marginBottom: responsiveHeight(3),
  },
  button: {
    width: responsiveWidth(40),
    height: responsiveHeight(5),
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveHeight(2),
  },

  subPrime: {
    fontSize: FONT_SIZE.small,
    color: Colors.lightText,
    fontFamily: Fonts.bold,
  },
});

export default Step;
