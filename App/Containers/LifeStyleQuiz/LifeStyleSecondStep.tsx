import React from 'react';
import {StyleSheet, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  Header,
  NavigationButton,
  PaginationSlider,
  TextWithHeading,
} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';

const LifeStyleSecondStep = ({navigation}: any) => {
  const goToNextScreen = () => {
    navigation.navigate(ROUTE.LifeStyleThirdStep);
  };
  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'Lifestyle Quiz'}
        onBackPress={navigation.goBack}
        style={styles.color}
        titleStyle={styles?.titleStyle}
      />
      <ScrollView>
        <View style={styles.viewStyle}>
          <TextWithHeading
            Heading={'1st GEAR'}
            summary={
              'Take the Lifestyle Quiz and match with a Venddor of your choice. You’re starting the first step shortly. '
            }
          />

          <TextWithHeading
            Heading={'2ND GEAR'}
            summary={
              'Locate the vehicle of your dreams through your Venddor or choose from one of our marketplace listings, with the support of your preferred Venddor or 24/7 guidance of a Venddealer.'
            }
          />

          <TextWithHeading
            Heading={'3RD GEAR'}
            summary={
              'Secure the listing by valuing your trade if applicable, followed by choosing your accessories, protections, payment terms, then getting approved. Within 1 hour, should our lender partners approve, you’ll be all set and awaiting delivery or pickup of your vehicle.'
            }
          />
          <TextWithHeading
            Heading={'4TH GEAR'}
            summary={
              'Meet us to take possession and enjoy the full Vendde Delivery experience.'
            }
          />
          <TextWithHeading
            Heading={'5TH GEAR'}
            summary={
              'Choose the most inspiring charitable option from our portfolio of ecology projects and Vendde will submit the donation on your behalf. Our partnerships enable you to offset co2 emissions with every transaction you successfully complete.'
            }
          />
          <TextWithHeading
            Heading={'6TH GEAR'}
            summary={
              'Vendde is a community based platform and your feedback is our informal social contract. Rate your experience and spread the word.'
            }
          />
          <View style={styles.paginationView}>
            <PaginationSlider numberOfDots={4} type={1} />
          </View>
        </View>
        <NavigationButton
          backButtonColor={Colors?.optionsView}
          nextButtonColor={Colors?.optionsView}
          onBackPressed={navigation?.goBack}
          onNextPressed={goToNextScreen}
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
    backgroundColor: Colors.primary,
    marginLeft: responsiveWidth(1),
  },
  viewStyle: {
    padding: responsiveWidth(6),
  },

  paginationView: {
    marginTop: responsiveHeight(8),
  },
  titleStyle: {
    fontSize: FONT_SIZE.large,
  },
});

export default LifeStyleSecondStep;
