import React, {useEffect, useRef, useState} from 'react';
import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  ButtonLikeCheckBox,
  GradientButton,
  Header,
  Loader,
  MCQSCircle,
  NavigationButton,
  TypesToJoinVendeInQuiz,
} from '../../Components';
import PagenationSlider from '../../Components/Pagenation_slider/Pagenation_slider';
import {FONT_SIZE, Toast_Types, UserRole} from '../../Constants';
import {QuizAction} from '../../Constants/ActionNames';
//eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {catchError, cloneDeep, quizTypes} from '../../Utilities';
import {BORDERRADIUSNew, CARDBORDERRADIUS} from '../../Themes/Helpers';

const LifeStyleThirdStep = ({navigation, route}: any) => {
  const dispatch = useDispatch();

  const [question, setQuestion]: any = useState([]);
  const isDataChanged = useRef(false);
  const from = route?.params?.from;
  const isfirsTime = useRef(true);
  const data = route?.params?.data;
  const whereScreenNavigate = route?.params?.whereScreenNavigate;
  const user = useSelector((state: IState) => state?.user?.user);
  const userId = route?.params?.userId;
  const quizType = route?.params?.quizType;

  const QuizLookingForSell = useSelector(
    (state: IState) => state?.Quiz?.QuizLookingForSell
  );
  const getQuizTypeStatus = useSelector(
    (state: IState) => state.Quiz.getQuizTypeStatus
  );
  const [questionNo, setQuestionNo]: any = useState(1);

  const [payload, setPayload]: any = useState([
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
  const [choice, setChoice]: any = useState([
    {
      value: 1,
      checked: false,
    },
    {
      value: 2,
      checked: false,
    },
    {
      value: 3,
      checked: false,
    },
    {
      value: 4,
      checked: false,
    },
    {
      value: 5,
      checked: false,
    },
  ]);
  const [types, settypes]: any = useState([
    {
      id: 1,
      type: 'The Director',
      skills1: 'Goal-Oriented',
      skills2: 'Risk-Taking',
      skills3: 'Good Under Stress',
      checked: false,
    },
    {
      id: 2,
      type: 'The Socializer',
      skills1: 'Relationship-Oriented',
      skills2: 'Outgoing',
      skills3: 'Enthusiastic',
      checked: false,
    },
    {
      id: 3,
      type: 'The Thinker',
      skills1: 'Detail-Oriented',
      skills2: 'Logical',
      skills3: 'Prepared',
      checked: false,
    },
    {
      id: 4,
      type: 'The Supporter',
      skills1: 'Task-Oriented',
      skills2: 'Stabilizing',
      skills3: 'Cautious',
      checked: false,
    },
  ]);

  const [utility, setutility]: any = useState([
    {
      id: 1,
      name: 'Kayaking',
      checked: false,
    },
    {
      id: 2,
      name: 'Camping',
      checked: false,
    },
    {
      id: 3,
      name: 'Off-roading',
      checked: false,
    },
    {
      id: 4,
      name: 'Towing',
      checked: false,
    },
    {
      id: 5,
      name: 'Golfing',
      checked: false,
    },
    {
      id: 6,
      name: 'Road-tripping',
      checked: false,
    },
    {
      id: 7,
      name: 'Social outings',
      checked: false,
    },
    {
      id: 8,
      name: 'Racing',
      checked: false,
    },
    {
      id: 9,
      name: 'Pet transport',
      checked: false,
    },
    {
      id: 10,
      name: 'Skiing/snowboarding',
      checked: false,
    },
    {
      id: 11,
      name: 'Car modification',
      checked: false,
    },
    {
      id: 12,
      name: 'Ride-sharing',
      checked: false,
    },
    {
      id: 13,
      name: 'Carpooling',
      checked: false,
    },
    {
      id: 14,
      name: 'Boating',
      checked: false,
    },
    {
      id: 15,
      name: 'Accessibility transport',
      checked: false,
    },
    {
      id: 16,
      name: 'Work commute',
      checked: false,
    },
    {
      id: 17,
      name: 'Moving supplies',
      checked: false,
    },
    {
      id: 18,
      name: 'Running errands',
      checked: false,
    },
  ]);
  const questions3 = useRef({
    Answer: 0,
  });
  useEffect(() => {
    if (from === 'pipeLine' && userId) {
      let data = {
        quizType: quizType,
        userId: userId,
      };
      dispatch(QuizAction.QuizLookingForSellRequest(data));
    } else {
      let data = {
        quizType:
          getQuizTypeStatus?.data?.quizType === quizTypes?.sell
            ? quizTypes?.purchase
            : getQuizTypeStatus?.data?.quizType || quizTypes?.purchase,
        userId: user?.userId,
      };
      dispatch(QuizAction.QuizLookingForSellRequest(data));
    }
    if (from) {
      dispatch(QuizAction.setNavigationScreen(from, data, whereScreenNavigate));
    }
  }, [userId]);

  const matchSingleSelectedItem = () => {
    if (QuizLookingForSell?.data?.personaityQuizList) {
      let newChoice = cloneDeep(choice);
      let parseIntergerAns = parseInt(
        QuizLookingForSell?.data?.personaityQuizList[0].answere
      );
      const filteredList = newChoice.filter((item, index) => {
        if (item?.value === parseIntergerAns) {
          item.checked = true;
        } else {
          item.checked = false;
        }
        return item;
      });
      setChoice([...filteredList]);
    }
    let newTypesList = cloneDeep(types);
    const filteredList2 = newTypesList.filter((item, index) => {
      let parseIntergerAns = parseInt(
        QuizLookingForSell?.data?.personaityQuizList[1].answere
      );
      if (item?.id === parseIntergerAns) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      return item;
    });
    settypes([...filteredList2]);
  };

  useEffect(() => {
    if (isfirsTime.current) {
      isfirsTime.current = false;
    } else {
      if (QuizLookingForSell?.data?.personaityQuizList) {
        setQuestion(QuizLookingForSell?.data?.personaityQuizList);
        QuizLookingForSell?.data?.personaityQuizList.map((item, index) => {
          if (index === 2) {
            let newpayload = payload;
            newpayload[2].isMultiAnswer = true;
            setPayload([...newpayload]);
            if (QuizLookingForSell?.data?.isQuizGiven) {
              let answereIndexes =
                item?.answere != null ? item?.answere.split(',') : null;
              if (answereIndexes !== null && answereIndexes[0] !== '') {
                const finalArr = utility.map((item, index) => {
                  let found = answereIndexes.find((val) => {
                    const convertToInt = parseInt(val);
                    return item?.id === convertToInt;
                  });
                  if (found) {
                    item.checked = true;
                  } else {
                    item.checked = false;
                  }
                  return item;
                });
                setutility([...finalArr]);
              } else {
                let newUtility = cloneDeep(utility);
                newUtility[0].checked = true;
                setutility([...newUtility]);
              }
            } else {
              let newUtility = cloneDeep(utility);
              newUtility[0].checked = true;
              setutility([...newUtility]);
            }
          } else {
            if (!QuizLookingForSell?.data?.isQuizGiven) {
              const newArray = payload.map((item, index) => {
                item.Answer = 1;
                item.quizId =
                  QuizLookingForSell?.data?.personaityQuizList[index]?.id;
                return item;
              });
              setPayload([...newArray]);
              let newChoice = cloneDeep(choice);
              let newTypes = cloneDeep(types);
              newTypes[0].checked = true;
              newChoice[0].checked = true;
              setChoice([...newChoice]);
              settypes([...newTypes]);
            } else {
              const newArray = payload.map((item, index) => {
                item.Answer =
                  QuizLookingForSell?.data?.personaityQuizList[index]?.answere;
                item.quizId =
                  QuizLookingForSell?.data?.personaityQuizList[index]?.id;
                item.quizType = QuizLookingForSell?.data?.quizType;
                return item;
              });

              setPayload([...newArray]);
              matchSingleSelectedItem();
            }
          }
        });
      }
    }
  }, [QuizLookingForSell?.data]);

  const keyExtractor = (item: any, index: any) => index.toString();

  const onTransmissionItemPressed = (value: any) => {
    let filteredList;
    let replaced = '';
    const newArr = utility.map((item: any) => {
      if (item?.id === value.id) {
        if (item?.checked === false) {
          item.checked = true;
          isDataChanged.current = true;
          replaced += item.id + ',';
          return item;
        }

        filteredList = utility.filter((item: any) => {
          return item?.checked === true;
        });

        if (filteredList.length === 1) {
          item.checked = true;
          catchError(
            'Sorry! you have to select atleast one option.',
            Toast_Types.warning
          );
        } else {
          item.checked = !item.checked;
        }
      }
      if (item?.checked) {
        isDataChanged.current = true;
        replaced += item.id + ',';
      }
      return item;
    });
    questions3.current.Answer = replaced?.replace(/,(?=[^,]*$)/, '');
    setutility([...newArr]);
  };
  const renderItemForBestTypes = ({item}: any) => {
    return (
      <TypesToJoinVendeInQuiz
        item={item}
        onPress={onPressHandlerForBestTypes}
        from={from}
      />
    );
  };
  const multipleSelection = () => {
    if (QuizLookingForSell?.data) {
      if (isDataChanged.current) {
        let l = payload;
        l[2].Answer = questions3?.current?.Answer;
        setPayload([...l]);
      }

      dispatch(QuizAction.setQuizPayload(payload, 1));
    }
  };
  const goToNextScreen = () => {
    if (QuizLookingForSell?.data?.personaityQuizList?.length > 0) {
      if (questionNo === 1) {
        setQuestionNo(2);
      } else if (questionNo === 2) {
        setQuestionNo(3);
      } else {
        if (from === 'pipeLine') {
          navigation.navigate(ROUTE.LifeStyleFourStep);
          return;
        } else {
          multipleSelection();
          navigation.navigate(ROUTE.LifeStyleFourStep);
        }
      }
    } else {
      catchError('Questions Not Found!', Toast_Types.error);
    }
  };
  const onPressHandlerForTick = (color: any) => {
    const newArr = choice.map((item: any) => {
      if (item?.value === color.value) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      if (item?.checked) {
        isDataChanged.current = true;
        let l = payload;

        l[0].Answer = item.value;
        setPayload([...l]);
      }
      return item;
    });
    setChoice([...newArr]);
  };
  const onPressHandlerForBestTypes = (color: any) => {
    const newArr = types.map((item: any) => {
      if (item?.type === color.type) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      if (item?.checked) {
        isDataChanged.current = true;
        let l = payload;

        l[1].Answer = item.id;
        setPayload([...l]);
      }
      return item;
    });
    settypes([...newArr]);
  };
  const renderTransmissionItem = ({item}: any) => {
    return (
      <ButtonLikeCheckBox
        disabled={from === 'pipeLine' ? true : false}
        selectedColor={Colors?.optionsView}
        textStyle={styles?.textStyle}
        style={styles.buttonBackColor}
        radioButton
        item={item}
        onPress={onTransmissionItemPressed}
      />
    );
  };
  // const renderItemForLifeStyleQuiz = ({item, index}: any) => {
  //   return (
  //     <View
  //       style={[
  //         styles.itemContainer,
  //         {borderColor: index === 2 ? Colors.primaryButton : 'rgb(31,30,35)'},
  //       ]}>
  //       <Text style={styles.title}> {item?.value}</Text>
  //     </View>
  //   );
  // };
  const renderItemForLifeStyleQuiz = ({item}: any) => {
    return (
      <MCQSCircle item={item} onPress={onPressHandlerForTick} from={from} />
    );
  };
  const onBackPress = () => {
    if (questionNo === 2) {
      setQuestionNo(1);
    } else if (questionNo === 3) {
      setQuestionNo(2);
    } else if (questionNo === 1) {
      navigation.goBack();
    }
  };
  return (
    <View style={styles.container}>
      <Loader fullScreen loading={QuizLookingForSell?.loading} />
      <Header
        title={'Lifestyle Quiz'}
        type={'Setting_Header'}
        onBackPress={onBackPress}
        style={styles.color}
        titleStyle={styles?.titleStyle}
      />
      <ScrollView>
        <View style={styles.viewStyle}>
          {questionNo === 1 && (
            <>
              <Text style={styles.middleTextStyle}>
                {question[0]?.question ? question[0]?.question : null}
              </Text>

              <FlatList
                contentContainerStyle={styles?.contentStyle}
                showsVerticalScrollIndicator={false}
                horizontal
                bounces={false}
                data={choice}
                keyExtractor={keyExtractor}
                renderItem={renderItemForLifeStyleQuiz}
              />
            </>
          )}
          {questionNo === 2 && (
            <>
              <Text style={styles.middleTextStyle}>
                {question[1]?.question ? question[1]?.question : null}
              </Text>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={types}
                keyExtractor={keyExtractor}
                renderItem={renderItemForBestTypes}
              />
            </>
          )}
          {questionNo === 3 && (
            <>
              <Text style={styles.middleTextStyle}>
                {question[2]?.question ? question[2]?.question : null}
              </Text>
              <View style={styles.flatlistView}>
                <FlatList
                  columnWrapperStyle={styles.columnWrapperStyle}
                  showsVerticalScrollIndicator={false}
                  data={utility}
                  numColumns={2}
                  keyExtractor={keyExtractor}
                  renderItem={renderTransmissionItem}
                />
              </View>
            </>
          )}
        </View>
        <GradientButton
          title="Next"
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
  textStyle: {
    textTransform: 'capitalize',
    padding: responsiveWidth(1.5),
  },
  itemContainer: {
    backgroundColor: 'rgb(31,30,35)',
    borderWidth: responsiveWidth(0.5),
    marginLeft: responsiveWidth(1.5),
    borderColor: 'rgb(31,30,35)',

    width: responsiveFontSize(8),
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveFontSize(8),
    ...CARDBORDERRADIUS,
  },
  title: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
  },
  contentStyle: {
    marginTop: responsiveHeight(2),

    height: responsiveHeight(10),
  },
  nextButton: {
    width: '90%',
    ...BORDERRADIUSNew,
    marginTop: responsiveHeight(3),
    marginBottom: responsiveHeight(6),
  },
  buttonBackColor: {
    backgroundColor: 'rgb(29,28,32)',
    ...BORDERRADIUSNew,
  },
  color: {
    backgroundColor: 'rgb(36,34,39)',
  },
  paginationSlider: {
    marginTop: responsiveHeight(6),
  },
  viewStyle: {
    padding: responsiveWidth(4),
  },
  TextStyle: {
    color: Colors?.lightText,
    textAlign: 'justify',
    fontSize: FONT_SIZE.medium,
    marginTop: responsiveHeight(2),
  },
  middleTextStyle: {
    color: Colors?.halfWhite,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    marginVertical: responsiveHeight(3),
  },
  columnWrapperStyle: {flex: 1},
  buttonLikeCheckBox: {
    borderRadius: 0,
    textTransform: 'capitalize',

    // backgroundColor:'#71629F'
  },
  flatlistView: {
    marginTop: responsiveHeight(4),
  },
  selectedColor: {
    backgroundColor: Colors?.primaryButton,
  },
  titleStyle: {
    fontSize: FONT_SIZE.large,
  },
});

export default LifeStyleThirdStep;
