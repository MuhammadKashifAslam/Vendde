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
  navigation?: any;
  item?: any;
}
const StepComponent: React.FC<Props> = ({item, navigation}) => {
  /////////////MAIN RENDER/////////
  return (
    <View style={styles.container}>
      <PipeLineCheckList
        from={PipeLineType.InProcess}
        navigation={navigation}
        item={item}
        type={'InProcessGarage'}
      />
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: Colors.primary,
  },
});

export default StepComponent;
