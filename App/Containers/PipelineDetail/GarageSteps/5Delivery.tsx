import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import PipeLineCheckList from '../../../Components/PipeLineCheckList/PipeLineCheckList';
import {FONT_SIZE, PipeLineType} from '../../../Constants';
import {Colors, Fonts} from '../../../Themes';
export interface Props {
  item?: any;
  navigation?: any;
}
const StepComponent: React.FC<Props> = ({item, navigation}) => {
  /////////////MAIN RENDER/////////
  return (
    <View style={styles.container}>
      <PipeLineCheckList
        navigation={navigation}
        from={'consign'}
        item={item}
        type={'Garage'}
      />
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: responsiveFontSize(10),
  },
  cancelDeal: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    color: Colors?.alertRed,
    alignSelf: 'center',
    marginTop: responsiveFontSize(10),
    width: responsiveWidth(93),
    textAlign: 'center',
  },
});

export default StepComponent;
