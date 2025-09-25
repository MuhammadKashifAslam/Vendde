import React, {useEffect, useRef, useState} from 'react';
import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  GradientButton,
  Header,
  NavigationButton,
  TypesToJoinVendeInQuiz,
} from '../../Components';
import PagenationSlider from '../../Components/Pagenation_slider/Pagenation_slider';
import {FONT_SIZE, Toast_Types, UserRole} from '../../Constants';
import {QuizAction} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {catchError, cloneDeep, quizTypes} from '../../Utilities';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

const LifeStyleFourStep = ({navigation}: any) => {
  const dispatch = useDispatch();

  const [question, setQuestion] = useState([]);

  const QuizLookingForSell = useSelector(
    (state: IState) => state?.Quiz?.QuizLookingForSell
  );
  const setNavigationScreen = useSelector(
    (state: IState) => state?.Quiz?.setNavigationScreen
  );

  const isDataChanged = useRef(false);
  const [questionNo, setQuestionNo]: any = useState(1);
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
  const [option, setOption] = useState([
    {
      id: 1,
      value: 'Under 1 year ',
      checked: false,
    },
    {
      id: 2,
      value: '4 - 6 years',
      checked: false,
    },
    {
      id: 3,
      value: '1 - 3 years',
      checked: false,
    },
    {
      id: 4,
      value: '7+ years',
    },
  ]);
  const [secondOption, setSecondOption] = useState([
    {
      id: 1,
      value: '< under $300 ',
      checked: false,
    },
    {
      id: 2,
      value: '$400 - $500',
      checked: false,
    },
    {
      id: 3,
      value: '$300 - $400',
      checked: false,
    },
    {
      id: 4,
      value: '$500+',
    },
  ]);
  const [thirdOption, setthirdOption] = useState([
    {
      id: 1,
      value: 'Under 10k',
      checked: false,
    },
    {
      id: 2,
      value: '20 - 30k',
      checked: false,
    },
    {
      id: 3,
      value: '10 - 20k',
      checked: false,
    },
    {
      id: 4,
      value: '30k +',
    },
  ]);
  const [accessoriesOption, setAccessoriesOption] = useState([
    {
      id: 1,
      value: 'Window Tint',
      checked: false,
    },
    {
      id: 2,
      value: 'Rubber Mats',
      checked: false,
    },
    {
      id: 3,
      value: 'Remote Starter',
      checked: false,
    },
    {
      id: 4,
      value: 'Winter Tires',
      checked: false,
    },
    {
      id: 5,
      value: 'Trailer Hitch',
      checked: false,
    },
    {
      id: 6,
      value: 'Winter Rims',
      checked: false,
    },
    {
      id: 7,
      value: 'Roof Racks',
      checked: false,
    },
    {
      id: 8,
      value: 'Service Credits',
      checked: false,
    },
  ]);
  const questions3 = useRef({
    Answer: 0,
  });
  const multipleSelection = () => {
    if (isDataChanged.current) {
      let l = payload;
      l[3].Answer = questions3?.current?.Answer;
      l[3].quizId = question[6]?.id;
      setPayload([...l]);
    }
    dispatch(QuizAction.setQuizPayload(payload, 2));
  };
  const onPressHandlerForBestTypes = (color: any) => {
    const newArr = option.map((item: any) => {
      if (item?.id === color.id) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      if (item?.checked) {
        isDataChanged.current = true;
        let l = payload;
        l[0].Answer = item.id;
        (l[0].quizId = question[3]?.id), setPayload([...l]);
      }
      return item;
    });
    setOption([...newArr]);
  };
  const onPressHandlerForSecondTypes = (color: any) => {
    const newArr = secondOption.map((item: any) => {
      if (item?.id === color.id) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      if (item?.checked) {
        let l = payload;
        l[2].Answer = item.id;
        (l[2].quizId = question[5]?.id), setPayload([...l]);
      }
      return item;
    });

    setSecondOption([...newArr]);
  };
  const onPressHandlerForThreeTypes = (color: any) => {
    const newArr = thirdOption.map((item: any) => {
      if (item?.id === color.id) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      if (item?.checked) {
        let l = payload;
        l[1].Answer = item.id;
        (l[1].quizId = question[4]?.id), setPayload([...l]);
      }
      return item;
    });
    setthirdOption([...newArr]);
  };

  const onPressHandlerForAccessoriesTypes = (color: any) => {
    let replaced = '';
    let filteredList;
    const newArr = accessoriesOption.map((item: any) => {
      if (item?.id === color.id) {
        if (item?.checked === false) {
          item.checked = true;
          isDataChanged.current = true;
          replaced += item.id + ',';
          return item;
        }
        filteredList = accessoriesOption.filter((item: any) => {
          return item.checked === true;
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
    setAccessoriesOption([...newArr]);
  };

  const renderItemForBestTypes = ({item}: any) => {
    return (
      <TypesToJoinVendeInQuiz
        item={item}
        onPress={onPressHandlerForBestTypes}
        type={'textWithCircle'}
        from={setNavigationScreen?.data}
      />
    );
  };
  const renderItemForSecondTypes = ({item}: any) => {
    return (
      <TypesToJoinVendeInQuiz
        item={item}
        onPress={onPressHandlerForSecondTypes}
        type={'textWithCircle'}
        from={setNavigationScreen?.data}
      />
    );
  };

  const renderItemForThreeTypes = ({item}: any) => {
    return (
      <TypesToJoinVendeInQuiz
        item={item}
        onPress={onPressHandlerForThreeTypes}
        type={'textWithCircle'}
        from={setNavigationScreen?.data}
      />
    );
  };
  const renderItemForAccessoriesTypes = ({item}: any) => {
    return (
      <TypesToJoinVendeInQuiz
        item={item}
        onPress={onPressHandlerForAccessoriesTypes}
        type={'textWithCircle'}
        from={setNavigationScreen?.data}
      />
    );
  };
  const matchMultpleItemIndex = (val: any) => {
    const convertToInt = parseInt(val);
    const filteredList = accessoriesOption.filter((item: any) => {
      if (item?.id === convertToInt) {
        item.checked = true;
      }

      return item;
    });
    setAccessoriesOption([...filteredList]);
  };
  const sixQuizDefaultValue = () => {
    const filteredList2 = secondOption.filter((item: any) => {
      let parseIntergerAns = parseInt(
        QuizLookingForSell?.data?.personaityQuizList[5]?.answere
          ? QuizLookingForSell?.data?.personaityQuizList[5]?.answere
          : 1
      );
      if (item?.id === parseIntergerAns) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      return item;
    });
    setSecondOption([...filteredList2]);
  };

  const matchSingleSelectedItem = () => {
    if (QuizLookingForSell?.data?.personaityQuizList?.length) {
      let parseIntergerAns = parseInt(
        QuizLookingForSell?.data?.personaityQuizList[4]?.answere
          ? QuizLookingForSell?.data?.personaityQuizList[4]?.answere
          : 1
      );
      const filteredList = option.filter((item: any) => {
        if (item?.id === parseIntergerAns) {
          item.checked = true;
        } else {
          item.checked = false;
        }
        return item;
      });
      setOption([...filteredList]);
    }

    const filteredList2 = thirdOption.filter((item: any) => {
      let parseIntergerAns = parseInt(
        QuizLookingForSell?.data?.personaityQuizList[5]?.answere
          ? QuizLookingForSell?.data?.personaityQuizList[5]?.answere
          : 1
      );
      if (item?.id === parseIntergerAns) {
        item.checked = true;
      }
      return item;
    });
    setthirdOption([...filteredList2]);
    sixQuizDefaultValue();
  };

  useEffect(() => {
    if (QuizLookingForSell?.data?.personaityQuizList) {
      setQuestion(QuizLookingForSell?.data?.personaityQuizList);
      QuizLookingForSell?.data?.personaityQuizList.map(
        (item: any, index: any) => {
          if (index > 2 && index <= 6) {
            if (index === 6) {
              let newpayload = payload;
              newpayload[3].isMultiAnswer = true;
              setPayload([...newpayload]);
              if (QuizLookingForSell?.data?.isQuizGiven) {
                let answereIndexes =
                  item.answere != null ? item?.answere?.split(',') : null;
                if (answereIndexes !== null && answereIndexes[0] !== '') {
                  answereIndexes.forEach((val: any) => {
                    matchMultpleItemIndex(val);
                  });
                } else {
                  let newUtility = cloneDeep(accessoriesOption);
                  newUtility[0].checked = true;
                  setAccessoriesOption([...newUtility]);
                }
              } else {
                let newUtility = cloneDeep(accessoriesOption);
                newUtility[0].checked = true;
                setAccessoriesOption([...newUtility]);
              }
            } else {
              if (!QuizLookingForSell?.data?.isQuizGiven) {
                const newArray = payload.map((item: any, index: any) => {
                  item.Answer = 1;
                  item.quizId =
                    QuizLookingForSell?.data?.personaityQuizList[3 + index]?.id;
                  return item;
                });
                setPayload([...newArray]);
                let newChoice = cloneDeep(option);
                let newTypes = cloneDeep(thirdOption);
                let newSecondOption = cloneDeep(secondOption);
                newTypes[0].checked = true;
                newChoice[0].checked = true;
                newSecondOption[0].checked = true;

                setOption([...newChoice]);
                setthirdOption([...newTypes]);
                setSecondOption([...newSecondOption]);
              } else {
                const newArray = payload.map((item, index) => {
                  item.Answer = QuizLookingForSell?.data?.personaityQuizList[
                    3 + index
                  ]?.answere
                    ? QuizLookingForSell?.data?.personaityQuizList[3 + index]
                        ?.answere
                    : 1;
                  item.quizId =
                    QuizLookingForSell?.data?.personaityQuizList[3 + index]?.id;
                  item.quizType =
                    QuizLookingForSell?.data?.quizType === quizTypes?.sell
                      ? 2
                      : QuizLookingForSell?.data?.quizType;
                  return item;
                });
                setPayload([...newArray]);
              }
            }
          }
        }
      );
      matchSingleSelectedItem();
    }
  }, [QuizLookingForSell?.data]);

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
        navigation.navigate(ROUTE.LifeStyleFifthStep);
        return;
      } else {
        multipleSelection();

        navigation.navigate(ROUTE.LifeStyleFifthStep);
      }
    }
  };

  const keyExtractor = (index: any) => index.toString();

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
      <ScrollView>
        <View style={styles.viewStyle}>
          {questionNo === 1 && (
            <>
              <Text style={styles.TextStyle}>
                {question[3]?.question ? question[3]?.question : null}
              </Text>
              <FlatList
                columnWrapperStyle={styles.columnWrapperStyle}
                showsVerticalScrollIndicator={false}
                data={option}
                numColumns={2}
                style={styles.flatList}
                keyExtractor={keyExtractor}
                renderItem={renderItemForBestTypes}
              />
            </>
          )}
          {questionNo === 2 && (
            <>
              <Text style={styles.TextStyle}>
                {question[4]?.question ? question[4]?.question : null}
              </Text>
              <FlatList
                columnWrapperStyle={styles.columnWrapperStyle}
                showsVerticalScrollIndicator={false}
                data={thirdOption}
                style={styles.flatList}
                numColumns={2}
                keyExtractor={keyExtractor}
                renderItem={renderItemForThreeTypes}
              />
            </>
          )}
          {questionNo === 3 && (
            <>
              <Text style={styles.TextStyle}>
                {question[5]?.question ? question[5]?.question : null}
              </Text>
              <FlatList
                columnWrapperStyle={styles.columnWrapperStyle}
                showsVerticalScrollIndicator={false}
                data={secondOption}
                numColumns={2}
                style={styles.flatList}
                keyExtractor={keyExtractor}
                renderItem={renderItemForSecondTypes}
              />
            </>
          )}
          {questionNo === 4 && (
            <>
              <Text style={styles.TextStyle}>
                {question[6]?.question ? question[6]?.question : null}
              </Text>
              <FlatList
                columnWrapperStyle={styles.columnWrapperStyle}
                showsVerticalScrollIndicator={false}
                data={accessoriesOption}
                style={styles.flatList}
                numColumns={2}
                keyExtractor={keyExtractor}
                renderItem={renderItemForAccessoriesTypes}
              />
            </>
          )}

          {/* <View style={styles.mainViewOfPaginationSlider}>
            <PagenationSlider
              type={user?.roleId === UserRole?.member ? 3 : 2}
              numberOfDots={user?.roleId === UserRole?.member ? 4 : 3}
            />
          </View> */}
        </View>
        {/* <NavigationButton
          backButtonColor={Colors?.optionsView}
          nextButtonColor={Colors?.optionsView}
          onBackPressed={navigation.goBack}
          onNextPressed={goToNextScreen}
        /> */}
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
  color: {
    backgroundColor: 'rgb(36,34,39)',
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
  columnWrapperStyle: {flex: 1},
  secondOptionTextStyle: {
    color: Colors?.lightText,

    fontSize: FONT_SIZE.medium,
    marginTop: responsiveHeight(10),
    lineHeight: responsiveHeight(2.3),
  },
  flatList: {
    marginTop: responsiveHeight(3),
  },
  mainViewOfPaginationSlider: {
    marginTop: responsiveHeight(10),
  },
  titleStyle: {
    fontSize: FONT_SIZE.large,
  },
  nextButton: {
    width: '90%',
    ...BORDERRADIUSNew,
    marginTop: responsiveHeight(3),
    marginBottom: responsiveHeight(6),
  },
});

export default LifeStyleFourStep;
