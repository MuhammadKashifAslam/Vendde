import React, {useEffect, useState} from 'react';
import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector, useDispatch} from 'react-redux';
import {
  GradientButton,
  Header,
  Loader,
  NavigationButton,
  TypesToJoinVendeInQuiz,
} from '../../Components';
import PagenationSlider from '../../Components/Pagenation_slider/Pagenation_slider';
import {FONT_SIZE, UserRole} from '../../Constants';
import {QuizAction} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {cloneDeep, quizTypes} from '../../Utilities';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

const LifeStyleFifthStep = ({navigation}: any) => {
  const user = useSelector((state: IState) => state?.user?.user);
  const QuizLookingForSell = useSelector(
    (state: IState) => state?.Quiz?.QuizLookingForSell
  );
  const setQuizPayload = useSelector(
    (state: IState) => state?.Quiz?.setQuizPayload
  );
  const setNavigationScreen = useSelector(
    (state: IState) => state?.Quiz?.setNavigationScreen
  );
  const setQuizForSell = useSelector(
    (state: IState) => state?.Quiz?.setQuizForSell
  );
  const [questionNo, setQuestionNo]: any = useState(1);

  const dispatch = useDispatch();
  const [powerTypeOption, setpowerTypeOption] = useState([
    {
      id: 1,
      value: 'Combustion (gas/diesel)',
      checked: false,
    },
    {
      id: 2,
      value: 'Electric',
      checked: false,
    },
    {
      id: 3,
      value: 'No preference',
      checked: false,
    },
  ]);
  const [drivingRoutesOption, setdrivingRoutesOption] = useState([
    {
      id: 1,
      value: 'I’m looking to get from point A to point B.',
      checked: false,
    },
    {
      id: 2,
      value: 'I want a vehicle that represents me and my personality.',
      checked: false,
    },
  ]);
  const [thirdOption, setThirdOption] = useState([
    {
      id: 1,
      value: 'Mostly city / urban',
      checked: false,
    },
    {
      id: 2,
      value: 'Mostly highway',
      checked: false,
    },
    {
      id: 3,
      value: 'Mostly rural',
      checked: false,
    },
  ]);
  const [driverTypeOption, setdriverTypeOption] = useState([
    {
      id: 1,
      value: 'Front-wheel / Rear-wheel',
      checked: false,
    },
    {
      id: 2,
      value: 'All-wheel drive / 4x4',
      checked: false,
    },
    {
      id: 3,
      value: 'Either',
      checked: false,
    },
  ]);
  const [question, setQuestion] = useState([]);

  const [payload, setPayload] = useState([
    {
      Answer: 0,
      quizType: quizTypes?.purchase,
      quizId: 0,
      isMultiAnswer: false,
    },
    {
      Answer: 0,
      quizType: quizTypes?.purchase,
      quizId: 0,
      isMultiAnswer: false,
    },
    {
      Answer: 0,
      quizType: quizTypes?.purchase,
      quizId: 0,
      isMultiAnswer: false,
    },
    {
      Answer: 0,
      quizType: quizTypes?.purchase,
      quizId: 0,
      isMultiAnswer: false,
    },
  ]);
  useEffect(() => {}, []);
  const selectedValueOfLastQuiz = () => {
    if (QuizLookingForSell?.data?.personaityQuizList) {
      let parseIntergerAns = parseInt(
        QuizLookingForSell?.data?.personaityQuizList[9]?.answere
          ? QuizLookingForSell?.data?.personaityQuizList[9]?.answere
          : 1
      );
      const filteredList = thirdOption.filter((item) => {
        if (item?.id === parseIntergerAns) {
          item.checked = true;
        } else {
          item.checked = false;
        }
        return item;
      });
      setThirdOption([...filteredList]);

      let parseIntergerAns2 = parseInt(
        QuizLookingForSell?.data?.personaityQuizList[10]?.answere
          ? QuizLookingForSell?.data?.personaityQuizList[10]?.answere
          : 1
      );
      const filteredList2 = driverTypeOption.filter((item) => {
        if (item?.id === parseIntergerAns2) {
          item.checked = true;
        } else {
          item.checked = false;
        }
        return item;
      });
      setdriverTypeOption([...filteredList2]);
    }
  };

  const matchSingleSelectedItem = () => {
    if (QuizLookingForSell?.data?.personaityQuizList) {
      let parseIntergerAns = parseInt(
        QuizLookingForSell?.data?.personaityQuizList[7]?.answere
          ? QuizLookingForSell?.data?.personaityQuizList[7]?.answere
          : 1
      );
      const filteredList = powerTypeOption.filter((item, index) => {
        if (item?.id === parseIntergerAns) {
          item.checked = true;
        } else {
          item.checked = false;
        }
        return item;
      });
      setpowerTypeOption([...filteredList]);
    }

    const filteredList2 = drivingRoutesOption.filter((item, index) => {
      let parseIntergerAns = parseInt(
        QuizLookingForSell?.data?.personaityQuizList[8]?.answere
          ? QuizLookingForSell?.data?.personaityQuizList[8]?.answere
          : 1
      );
      if (item?.id === parseIntergerAns) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      return item;
    });
    setdrivingRoutesOption([...filteredList2]);
    selectedValueOfLastQuiz();
  };

  useEffect(() => {
    if (QuizLookingForSell?.data?.personaityQuizList) {
      setQuestion(QuizLookingForSell?.data?.personaityQuizList);
      QuizLookingForSell?.data?.personaityQuizList.map((item, index) => {
        if (index > 6) {
          if (!QuizLookingForSell?.data?.isQuizGiven) {
            const newArray = payload.map((item, index) => {
              item.Answer = 1;
              item.quizId =
                QuizLookingForSell?.data?.personaityQuizList[7 + index]?.id;
              return item;
            });
            setPayload([...newArray]);
            let newpowerTypeOption = cloneDeep(powerTypeOption);
            let newdrivingRoutesOption = cloneDeep(drivingRoutesOption);
            let newthirdOption = cloneDeep(thirdOption);
            let newdriverTypeOption = cloneDeep(driverTypeOption);
            newpowerTypeOption[0].checked = true;
            newdrivingRoutesOption[0].checked = true;
            newthirdOption[0].checked = true;
            newdriverTypeOption[0].checked = true;
            setpowerTypeOption([...newpowerTypeOption]);
            setdrivingRoutesOption([...newdrivingRoutesOption]);
            setThirdOption([...newthirdOption]);
            setdriverTypeOption([...newdriverTypeOption]);
          } else {
            const newArray = payload.map((item, index) => {
              item.Answer = QuizLookingForSell?.data?.personaityQuizList[
                7 + index
              ]?.answere
                ? QuizLookingForSell?.data?.personaityQuizList[7 + index]
                    ?.answere
                : 1;
              item.quizId =
                QuizLookingForSell?.data?.personaityQuizList[7 + index]?.id;
              item.quizType =
                QuizLookingForSell?.data?.quizType === quizTypes?.sell
                  ? quizTypes?.purchase
                  : QuizLookingForSell?.data?.quizType;
              return item;
            });
            setPayload([...newArray]);
          }
        }
      });

      matchSingleSelectedItem();
    }
  }, [QuizLookingForSell?.data]);

  const onPressHandlerForBestTypes = (color) => {
    const newArr = powerTypeOption.map((item, index) => {
      if (item?.id === color.id) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      if (item?.checked) {
        let l = payload;
        l[0].Answer = item.id;
        (l[0].quizId = question[7].id), setPayload([...l]);
      }
      return item;
    });
    setpowerTypeOption([...newArr]);
  };

  const onPressHandlerForDrivingRoutes = (color) => {
    const newArr = drivingRoutesOption.map((item, index) => {
      if (item?.id === color.id) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      if (item?.checked) {
        let l = payload;
        l[1].Answer = item.id;
        (l[1].quizId = question[8].id), setPayload([...l]);
      }
      return item;
    });
    setdrivingRoutesOption([...newArr]);
  };

  const onPressHandlerForThirdTypes = (color) => {
    const newArr = thirdOption.map((item, index) => {
      if (item?.id === color.id) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      if (item?.checked) {
        let l = payload;
        l[2].Answer = item.id;
        (l[2].quizId = question[9]?.id), setPayload([...l]);
      }
      return item;
    });
    setThirdOption([...newArr]);
  };

  const onPressHandlerFordriverTypeOption = (color) => {
    const newArr = driverTypeOption.map((item, index) => {
      if (item?.id === color.id) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      if (item?.checked) {
        let l = payload;
        l[3].Answer = item.id;
        (l[3].quizId = question[10]?.id), setPayload([...l]);
      }
      return item;
    });
    setdriverTypeOption([...newArr]);
  };
  const renderItemForBestTypes = ({item}: any) => {
    return (
      <TypesToJoinVendeInQuiz
        circleStyle={styles.circleStyle}
        item={item}
        onPress={onPressHandlerForBestTypes}
        type={'textWithCircle'}
        width={'98%'}
        from={setNavigationScreen?.data}
      />
    );
  };
  const renderItemForDrivingRoutes = ({item}: any) => {
    return (
      <TypesToJoinVendeInQuiz
        circleStyle={styles.circleStyle}
        item={item}
        onPress={onPressHandlerForDrivingRoutes}
        type={'textWithCircle'}
        width={'98%'}
        from={setNavigationScreen?.data}
      />
    );
  };
  const renderItemdriverTypeOption = ({item}: any) => {
    return (
      <TypesToJoinVendeInQuiz
        circleStyle={styles.circleStyle}
        item={item}
        width={'98%'}
        onPress={onPressHandlerFordriverTypeOption}
        type={'textWithCircle'}
        from={setNavigationScreen?.data}
      />
    );
  };
  const renderItemForThirdTypes = ({item}: any) => {
    return (
      <TypesToJoinVendeInQuiz
        item={item}
        width={'98%'}
        onPress={onPressHandlerForThirdTypes}
        type={'textWithCircle'}
        from={setNavigationScreen?.data}
      />
    );
  };

  const goToNextScreen = () => {
    if (questionNo === 1) {
      setQuestionNo(2);
    }
    if (questionNo === 2) {
      setQuestionNo(3);
    }
    if (questionNo === 3) {
      setQuestionNo(4);
    }
    if (questionNo === 4) {
      if (setNavigationScreen?.data === 'pipeLine') {
        navigation.navigate(
          setNavigationScreen?.whereScreenNavigate ===
            ROUTE?.MUVERPIPELINEGARAGE
            ? ROUTE?.MUVERPIPELINE
            : ROUTE?.ASSOCIATEDMEMEBER,
          {
            screen: setNavigationScreen?.whereScreenNavigate,
            params: {data: setNavigationScreen?.userData},
          }
        );
        return;
      } else {
        let newArr = [
          ...setQuizPayload?.data?.quizForm1,
          ...setQuizPayload?.data?.quizForm2,
          ...payload,
        ];
        let screen = setNavigationScreen?.data;

        dispatch(QuizAction.setQuizForSellRequest(newArr));

        setTimeout(() => {
          if (screen === ROUTE?.SETTINGS) {
            navigation.navigate(ROUTE.SETTINGS, {
              screen: ROUTE?.SETTINGSFIRST,
            });
          } else {
            navigation.navigate(ROUTE.ProfileInfo);
          }
        }, 1200);
      }
    }
  };

  const keyExtractor = (item, index) => index.toString();
  const onBackPress = () => {
    if (questionNo === 2) {
      setQuestionNo(1);
    }
    if (questionNo === 3) {
      setQuestionNo(2);
    }
    if (questionNo === 4) {
      setQuestionNo(3);
    }
    if (questionNo === 1) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title={'Lifestyle Quiz'}
        type={'Setting_Header'}
        onBackPress={onBackPress}
        style={styles.color}
        titleStyle={styles?.titleStyle}
      />
      <Loader fullScreen loading={setQuizForSell?.loading} />
      <ScrollView>
        <View style={styles.viewStyle}>
          {questionNo === 1 && (
            <>
              <Text style={styles.TextStyle}>
                {question[7]?.question ? question[7]?.question : null}
              </Text>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={powerTypeOption}
                style={styles.flatList}
                keyExtractor={keyExtractor}
                renderItem={renderItemForBestTypes}
              />
            </>
          )}
          {questionNo === 2 && (
            <>
              <Text style={styles.TextStyle}>
                {question[8]?.question ? question[8]?.question : null}
              </Text>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={drivingRoutesOption}
                style={styles.flatList}
                keyExtractor={keyExtractor}
                renderItem={renderItemForDrivingRoutes}
              />
            </>
          )}
          {questionNo === 3 && (
            <>
              <Text style={styles.TextStyle}>
                {question[9]?.question ? question[9]?.question : null}
              </Text>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={thirdOption}
                style={styles.flatList}
                keyExtractor={keyExtractor}
                renderItem={renderItemForThirdTypes}
              />
            </>
          )}
          {questionNo === 4 && (
            <>
              <Text style={styles.TextStyle}>
                {question[10]?.question ? question[10]?.question : null}
              </Text>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={driverTypeOption}
                style={styles.flatList}
                keyExtractor={keyExtractor}
                renderItem={renderItemdriverTypeOption}
              />
            </>
          )}
        </View>
        <GradientButton
          title={
            questionNo === 4
              ? setNavigationScreen?.data === 'pipeLine'
                ? 'Close'
                : 'Submit'
              : 'Next'
          }
          onPress={goToNextScreen}
          style={styles.nextButton}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  color: {
    backgroundColor: 'rgb(36,34,39)',
  },
  flatList: {
    marginTop: responsiveHeight(3),
  },
  viewStyle: {
    padding: responsiveWidth(5),
  },
  TextStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    width: responsiveWidth(80),
    lineHeight: responsiveHeight(2.5),
    marginLeft: responsiveWidth(2.5),
    marginTop: responsiveHeight(2.5),
  },
  nextButton: {
    width: '90%',
    ...BORDERRADIUSNew,
    marginBottom: responsiveHeight(6),
    marginTop: responsiveHeight(3),
  },
  titleStyle: {
    fontSize: FONT_SIZE.large,
  },
});

export default LifeStyleFifthStep;
