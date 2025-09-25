import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, GradientButton, Header} from '../../../Components';
import {FONT_SIZE} from '../../../Constants';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';

export interface Props {
  searchMuvers?(): void;
  letDoIt?(): void;
  closeModal?(): void;
  getQuizTypeStatus?: any;
}

const FindMuver: React.FC<Props> = ({
  searchMuvers,
  closeModal,
  letDoIt,
  getQuizTypeStatus,
}) => {
  const [quizAttempted, setquizAttempted] = useState(true);

  const onSkipPressed = () => {
    searchMuvers();
  };

  const onLetsDoItPressed = () => {
    letDoIt();
    // setquizAttempted((p) => !p);
  };

  return (
    <View style={styles.container}>
      <Header
        type={'FindVenddor'}
        style={styles.header}
        translucent
        onBackPress={closeModal}
        title={'Find a Venddor'}
        titleStyle={styles?.titleStyle}
      />

      <View style={styles.textWraper}>
        <Text style={[styles.text, styles.text1]}>
          {quizAttempted
            ? 'Before proceeding, we recommend completing our quick lifestyle quiz. This will help us provide you with a list of Venddors that you’re more likely to get along with.'
            : 'If you are new to VENDDE and lack car shopping experience, having access to a trained professional can be a helpful resource to help guide you through your first transaction and beyond.'}
        </Text>
        <Text style={[styles.text, styles.text1]}>
          {quizAttempted
            ? 'The quiz is broken down into two pages and takes approximately 3 minutes to complete.'
            : 'Certain types of transactions will require a Venddor’s assistance so why not choose your own rather than have us assign one for you?!'}
        </Text>
      </View>

      {quizAttempted ? (
        <View style={styles.buttonWrapper}>
          <GradientButton
            titleStyle={styles.buttonText}
            style={styles.skipButton}
            onPress={onSkipPressed}
            title={'Skip'}
            color={Colors.primaryGradientUnselected}
          />
          <GradientButton
            disabled={getQuizTypeStatus?.isQuizGiven}
            titleStyle={styles.buttonText}
            style={styles.buttonQuiz}
            onPress={onLetsDoItPressed}
            title={"Let's do it"}
          />
        </View>
      ) : null}
    </View>
  );
};

//   <Button
//     titleStyle={styles.buttonText}
//     style={styles.button}
//     onPress={onFindMuverPressed}
//     title={'Find a Venddor'}
//   />
// )

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    width: responsiveWidth(100),
  },
  header: {
    backgroundColor: Colors.primary,
    marginLeft: responsiveWidth(1),
  },

  textWraper: {
    flex: 1,
    paddingTop: responsiveHeight(15),
  },
  text: {
    fontSize: FONT_SIZE.small,
    textAlign: 'center',
    color: Colors.white,
    width: '90%',
    alignSelf: 'center',
    fontFamily: Fonts.regular,
  },
  buttonText: {textTransform: 'none'},
  text1: {
    marginVertical: '3%',
  },

  button: {
    backgroundColor: Colors.primaryButton,
    width: '90%',
    alignSelf: 'center',
    marginBottom: '65%',
    ...BORDERRADIUS,
  },
  skipButton: {
    width: '48%',
    marginTop: '30%',
  },

  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '90%',
    alignSelf: 'center',
    marginBottom: '65%',
  },
  buttonQuiz: {
    width: '48%',
    marginTop: '30%',
  },
  titleStyle: {
    fontSize: FONT_SIZE.large,
  },
});

export default FindMuver;
