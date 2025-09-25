import React, {useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import {
  Header,
  TabComponentMuvologistOverview as Muvologist,
} from '../../Components';
import {UserRole} from '../../Constants';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import Muver from './MuverPipeline';
import {responsiveWidth} from 'react-native-responsive-dimensions';
import colors from '../../Themes/Colors';

export interface Props {
  navigation: any;
}
const PipeLine: React.FC<Props> = ({navigation}) => {
  const userRoleId = useSelector((state: IState) => state.user?.user?.roleId);

  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'PIPELINE'}
        style={{backgroundColor: colors.gray}}
        onBackPress={navigation.goBack}
      />
      {userRoleId === UserRole?.venddor ? (
        <Muver navigation={navigation} />
      ) : (
        <Muvologist />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
  },
});

export default PipeLine;
