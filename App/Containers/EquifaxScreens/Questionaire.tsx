import React, {useEffect, useRef, useState} from 'react';
import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  CheckBox,
  GradientButton,
  Loader,
  TextInput,
} from '../../Components';
import {FONT_SIZE, navigation} from '../../Constants';
import {EquiFaxActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import colors from '../../Themes/Colors';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {catchError, cloneDeep} from '../../Utilities';
import Header from './Header';

export interface Props {}
const Step: React.FC<Props> = ({}) => {
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const getEquiFaxQuestions = useSelector(
    (state: IState) => state?.equifax?.getEquiFaxQuestion
  );
  const dispatch = useDispatch();
  const renderedTime = useRef(0);

  const keyExtractor = (item: object, index: number) => index.toString();
  const [Data, setData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [disble, setDisble]: any = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setLoader(false);
    }, 2000);
    setData(getEquiFaxQuestions?.data?.item1);
  }, [getEquiFaxQuestions?.data]);
  useEffect(() => {
    if (Data?.length > 0) {
      let count = 0;
      Data.forEach((item, index) => {
        item.eqAnswerChoices.forEach((item, index) => {
          if (item.isChecked) {
            count += 1;
          }
        });
      });
      if (count === getEquiFaxQuestions?.data?.item1?.length) {
        setDisble(false);
      }
    }
  }, [Data]);
  const onCheck = (indexList: any, mainIndexList: any) => {
    let newData = cloneDeep(Data);
    let changedData = newData.map((item: object, index: number) => {
      let newItem = item;
      if (index === mainIndexList) {
        let changedChoice = item.eqAnswerChoices.map((item, index) => {
          if (index === indexList) {
            item.isChecked = true;
          } else {
            item.isChecked = false;
          }
          return item;
        });
        newItem = {...item, eqAnswerChoices: changedChoice};
      } else {
        newItem = item;
      }
      return newItem;
    });
    setData(changedData);
  };

  const checkQuestions = () => {
    setLoader(true);
    let newPayload = Data.map((item: any) => {
      let answerIdList = item.eqAnswerChoices.map((item: any) => {
        if (item.isChecked === true) {
          return item.answerId;
        }
      });
      let answerId = answerIdList.filter((n) => n);
      return {
        transactionId: item.transactionId,
        questionId: item.questionId,
        answerId: answerId[0],
      };
    });
    let correct = false;
    newPayload.forEach((item: any) => {
      if (item.answerId) {
        correct = true;
      } else {
        correct = false;
      }
    });
    if (correct) {
      dispatch(EquiFaxActions.saveEquiFaxAnswersRequest(newPayload, onSuccess));
    } else {
      setLoader(false);
      catchError('Unable to verify answer');
    }
  };
  const onSuccess = () => {
    dispatch(EquiFaxActions.getPreQualificationRequest(userId));
    setLoader(false);
    navigation.navigate(ROUTE.CHECKVERIFICATION);
  };
  const Questions = ({item, index}) => {
    let mainIndex = index;
    return (
      <>
        <Text style={styles.text}>{index + 1 + '. ' + item.questionText}</Text>
        <FlatList
          bounces={false}
          showsVerticalScrollIndicator={false}
          data={item.eqAnswerChoices}
          scrollEnabled={false}
          initialNumToRender={5}
          keyExtractor={keyExtractor}
          renderItem={({item, index}) => (
            <View style={styles.row}>
              <CheckBox
                onPress={() => onCheck(index, mainIndex)}
                checked={item?.isChecked ? true : false}
                checkboxStyle={styles.checkBox}
              />
              <TextInput
                style={styles.input}
                disabled={true}
                containerStyle={styles.inputContainer}
                value={item.answerText}
              />
            </View>
          )}
        />
      </>
    );
  };
  return (
    <View style={styles.container}>
      <Loader fullScreen loading={loader} />
      <Header title={'Credit Snapshot'} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.haderText}>
          {getEquiFaxQuestions?.data?.item1 &&
          getEquiFaxQuestions?.data?.item1?.length
            ? 'Confirming Identity'
            : 'Your Results'}
        </Text>
        {getEquiFaxQuestions?.data?.item1 &&
        getEquiFaxQuestions?.data?.item1?.length ? (
          <>
            <FlatList
              nestedScrollEnabled={true}
              bounces={false}
              showsVerticalScrollIndicator={false}
              data={Data}
              keyExtractor={keyExtractor}
              renderItem={Questions}
            />
            <GradientButton
              disabled={disble}
              title={'submit Credit Snapshot'}
              onPress={checkQuestions}
              style={styles.button}
            />
          </>
        ) : (
          <>
            <Text style={[styles.text, styles.description]}>
              Oops! It seems like we are not able to verify you. Please contact
              Vendde Agency from your chat.
            </Text>
            <GradientButton
              title={'PROCEED TO PREQUALIFICATION  '}
              onPress={() => navigation.navigate(ROUTE.OWNERORRENTER)}
              style={styles.button}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#242227'},
  button: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginTop: responsiveFontSize(6),
    marginBottom: responsiveFontSize(15),
    ...BORDERRADIUSNew,
  },
  haderText: {
    textAlign: 'center',
    backgroundColor: 'rgba(89, 88, 93, 0.1)',
    color: colors.white,
    alignSelf: 'center',
    width: '100%',
    paddingVertical: responsiveHeight(1.5),
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
  },
  text: {
    color: Colors.lightText,
    marginVertical: responsiveFontSize(2),
    marginTop: responsiveFontSize(4),
    width: responsiveWidth(90),
    alignSelf: 'center',
    fontSize: FONT_SIZE.medium,
    lineHeight: responsiveFontSize(2.5),
    fontFamily: Fonts.bold,
  },
  description: {
    marginTop: responsiveFontSize(15),
    fontSize: FONT_SIZE.large,
    textAlign: 'center',
    fontFamily: Fonts.bold,
  },
  row: {
    flexDirection: 'row',
    marginTop: responsiveFontSize(0.8),
    alignSelf: 'center',
    width: responsiveWidth(90),
    justifyContent: 'center',
  },
  checkBox: {
    backgroundColor: colors.blackLight,
    height: responsiveHeight(2.7),
    width: responsiveHeight(2.7),
    borderWidth: 0,
  },
  inputContainer: {
    ...BORDERRADIUSNew,
    overflow: 'hidden',
  },
  input: {
    paddingright: responsiveWidth(5),
    width: responsiveWidth(79),
    height: responsiveFontSize(4.5),
    backgroundColor: Colors.blackLight,
  },
});

export default Step;
