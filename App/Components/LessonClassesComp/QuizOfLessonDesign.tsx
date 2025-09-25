import React, {useCallback, useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {TextInput} from '../../Components';
import {FONT_SIZE, IOS} from '../../Constants';
import {GreenTick, Wrong} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';

export interface Props {
  item?: any;
  onPressToAdd?(data, bol): void;
  userId?: any;
  isQuizSubmitted?: any;
}

const QuizOfLessonDesign: React.FC<Props> = ({
  item,
  userId,
  onPressToAdd,
  isQuizSubmitted,
}) => {
  const [FirstText, setFirstText] = useState('');
  const [lastText, setLastText] = useState('');
  const [isMatchAns, setisMatchAns] = useState(false);
  const [isStart, setIsStart] = useState(false);
  const [text, setText] = useState(isQuizSubmitted && item?.correctAnswere);

  useEffect(() => {
    if (item) {
      const parts = item?.quizText.split(/\@+/);
      const lastName = parts.pop();
      setFirstText(parts);
      setLastText(lastName);
    }
  }, []);
  const onPressToSave = (text, isMatchAns) => {
    let data = {
      UserId: userId,
      QuizId: item?.id,
      Answere: text,
    };
    onPressToAdd(data, isMatchAns);
  };
  const onAddAnswer = (text) => {
    setText(text);
    if (text.trim() === '') {
      setIsStart(false);
    } else {
      setIsStart(true);
    }
    if (
      text?.replace(/^\s+|\s+$/g, '').toLowerCase() ===
      item?.correctAnswere.toLowerCase()
    ) {
      setisMatchAns(true);
      onPressToSave(text?.replace(/^\s+|\s+$/g, ''), true);
    } else {
      setisMatchAns(false);
      onPressToSave(text?.replace(/^\s+|\s+$/g, ''), false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles?.mainView}>
        <View style={styles?.viewOfValidation}>
          {isQuizSubmitted ? null : isStart ? (
            isMatchAns ? (
              <GreenTick height={FONT_SIZE.x6Large} width={FONT_SIZE.large} />
            ) : (
              <Wrong height={FONT_SIZE.x6Large} width={FONT_SIZE.large} />
            )
          ) : null}
        </View>
        <View style={styles?.viewOfmainText}>
          <Text style={styles?.textStyle}>
            {item?.order + ' . ' + FirstText}{' '}
          </Text>

          <TextInput
            disabled={isQuizSubmitted ? true : false}
            placeholderTextColor={Colors.lightText}
            style={styles.input}
            onChangeText={onAddAnswer}
            value={text}
            // caretHidden={false}
          />
          <Text style={styles?.lastText}>{lastText}</Text>
        </View>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  textStyle: {
    color: Colors?.white,
    marginLeft: responsiveWidth(3),
    fontSize: FONT_SIZE.medium,
    lineHeight: responsiveHeight(5),
  },
  input: {
    borderColor: Colors.optionsView,
    borderWidth: 1,
    marginHorizontal: responsiveWidth(2),
    backgroundColor: Colors.primaryLight,
    height: responsiveHeight(4.5),
    padding: responsiveWidth(0),
    fontSize: FONT_SIZE.small,
    paddingLeft: responsiveWidth(2),
    width: responsiveWidth(30),
  },

  mainView: {
    flexDirection: 'row',
    marginBottom: responsiveHeight(3),
  },
  lastText: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    lineHeight: responsiveHeight(4),
  },
  viewOfmainText: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 1,
  },
  viewOfValidation: {
    marginTop: responsiveHeight(1),
  },
});

export default QuizOfLessonDesign;
