import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Header, SettingOptionCard} from '../../Components';
import {
  FONT_SIZE,
  onQuizLifeStyle,
  Toast_Types,
  UserRole,
} from '../../Constants';
import {QuizAction} from '../../Constants/ActionNames';
import {dolarSign, Lookingpurchase} from '../../Images/SVGIcons/SvgIcons';
//eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {catchError} from '../../Utilities';

const LifeStyleQuizFirstStep = ({navigation, route}: any) => {
  const user = useSelector((state: IState) => state?.user?.user);

  const getQuizTypeStatus = useSelector(
    (state: IState) => state.Quiz.getQuizTypeStatus
  );
  const from = route?.params?.from;
  const dispatch = useDispatch();
  const [LifeStyleQuiz, setLifeStyleQuiz]: any = useState([
    {
      id: 1,
      image: dolarSign,
      title: 'I Want to Sell',
      description: 'Sell your vehicle directly to Vendde.',
      pressed: false,
    },
    {
      id: 2,
      image: Lookingpurchase,
      title: 'I Want to Purchase',
      description: 'Shop for something in the marketplace.',

      pressed: false,
    },
  ]);

  useEffect(() => {
    dispatch(QuizAction.getQuizTypeStatusRequest(user?.userId));
    if (from) {
      dispatch(QuizAction.setNavigationScreen(from));
    }
  }, []);

  const onPressToGo = (item: any) => {
    if (item?.id === 1 && user?.roleId === UserRole?.member) {
      if (
        (!getQuizTypeStatus?.data?.isQuizGiven ||
          getQuizTypeStatus?.data?.isQuizGiven) &&
        getQuizTypeStatus?.data?.quizType !== 2 &&
        getQuizTypeStatus?.data?.quizType !== 3
      ) {
        navigation.navigate(ROUTE.LookingForSellStep2);
      } else {
        catchError(
          'Sorry you have already given purchase quiz',
          Toast_Types.info
        );
      }
    }

    if (item?.id === 2) {
      navigation.navigate(ROUTE.LifeStyleThirdStep);
    }
  };
  const keyExtractor = (item: any, index: any) => index.toString();

  const renderItemForLifeStyleQuiz = ({item, index}: any) => {
    return (
      <SettingOptionCard
        index={index}
        item={item}
        onPress={onPressToGo}
        type={'LifeStyleQuiz'}
        roleId={user?.roleId}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title={'Lifestyle Quiz'}
        onBackPress={navigation?.goBack}
        style={Colors.grey}
        type={route?.params?.from === 'Settings' ? 'Setting_Header' : ''}
      />
      <Text style={styles.TextStyle}>{onQuizLifeStyle?.text}</Text>
      <FlatList
        contentContainerStyle={styles?.contentStyle}
        showsVerticalScrollIndicator={false}
        bounces={false}
        data={LifeStyleQuiz}
        keyExtractor={keyExtractor}
        renderItem={renderItemForLifeStyleQuiz}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  color: {
    backgroundColor: Colors.black,
    marginLeft: responsiveWidth(1),
  },
  viewStyle: {
    width: '92%',
    alignSelf: 'center',
  },
  TextStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.small,
    width: responsiveWidth(75),
    lineHeight: responsiveHeight(2.5),
    marginVertical: responsiveHeight(3),
    marginLeft: responsiveWidth(5),
    textAlign: 'justify',
  },
  contentStyle: {
    alignItems: 'center',
  },
});

export default LifeStyleQuizFirstStep;
