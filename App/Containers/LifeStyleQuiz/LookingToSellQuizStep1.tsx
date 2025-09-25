import React from 'react';
import {StyleSheet, View, ScrollView} from 'react-native';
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

const LookingToSellFirstStep = ({navigation}:any) => {
  const goToNextScreen = () => {
    navigation.navigate(ROUTE.LookingForSellStep2);
  };
  return (
    <View style={styles.container}>
      <Header
        title={'Lifestyle Quiz'}
        onBackPress={navigation.goBack}
        style={styles.color}
        type={'Lifestyle Quiz'}
        titleStyle={styles?.titleStyle}
      />
      <ScrollView>
        <View style={styles.viewStyle}>
          <TextWithHeading
            Heading={'1st GEAR'}
            summary={
              'Take the Lifestyle Quiz and match with a Venddor of your choice. You’re starting the first step shortly.'
            }
          />

          <TextWithHeading
            Heading={'2ND GEAR'}
            summary={
              'Value your trade by taking pictures and telling us a bit about it. You can do this on your own, with the online or in-person assistance of your Venddor, or with the 24/7 guidance of a Venddealer.'
            }
          />

          <TextWithHeading
            Heading={'3RD GEAR'}
            summary={
              'Choose to either sell your vehicle to us outright or place it in our marketplace for consignment through your Venddor.'
            }
          />
          <TextWithHeading
            Heading={'4TH GEAR'}
            summary={
              'Once your vehicle sells, Vendde will arrange pick up at a convenient time. Your payment will deposit shortly after the vehicle’s mechanical inspection.'
            }
          />
          <TextWithHeading
            Heading={'5TH GEAR'}
            summary={
              'Vendde is a community based platform and your feedback is our informal social contract. Rate your experience and spread the word.'
            }
          />

          <View style={styles?.viewOfPagination}>
            <PaginationSlider type={1} numberOfDots={2} />
          </View>
        </View>
        <NavigationButton
          backButtonColor={Colors?.optionsView}
          nextButtonColor={Colors?.optionsView}
          onBackPressed={navigation.goBack}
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
    padding: responsiveWidth(5),
  },
  viewOfPagination: {
    marginTop: responsiveHeight(4),
  },
  paginationSlider: {
    marginHorizontal: responsiveWidth(2),
  },
  titleStyle: {
    fontSize: FONT_SIZE.large,
  },
});

export default LookingToSellFirstStep;
