import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import {Header, SettingOptionCard} from '../../Components';
import {FONT_SIZE, SettingCardList, UserRole} from '../../Constants';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {IState} from '../../Models';
import SettingItem from './settingItem';
const Setting = ({navigation}: any) => {
  const user = useSelector((state: IState) => state.user.user);
  const onPress = (item: any) => {
    if (
      (user?.roleId === UserRole?.venddor ||
        user?.roleId === UserRole?.venddealler) &&
      item?.title === 'Lifestyle Quiz'
    ) {
      navigation.navigate(ROUTE.LifeStyleQuiz, {
        screen: ROUTE?.LifeStyleThirdStep,
        params: {from: ROUTE?.SETTINGS},
      });
    } else {
      if (item?.stack) {
        navigation.navigate(ROUTE.LifeStyleQuiz, {
          screen: ROUTE?.LifeStyleQuizFirstStep,
          params: {from: ROUTE?.SETTINGS},
        });
      } else {
        navigation.navigate(item.screen, {
          ...(item.from ? {from: item.from} : null),
        });
      }
    }
  };

  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'Settings'}
        onBackPress={navigation.goBack}
      />
      <ScrollView
        contentContainerStyle={LISTPADDINGBOTTOM}
        showsVerticalScrollIndicator={false}>
        {SettingCardList?.map((item) => (
          <SettingItem item={item} onPress={onPress} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  titleStyle: {
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.large,
  },
  containerStyle: {
    backgroundColor: Colors?.settingHeader,
  },
});

export default Setting;
