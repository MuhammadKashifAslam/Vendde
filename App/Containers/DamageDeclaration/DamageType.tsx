import React, {useEffect} from 'react';
import {StatusBar, StyleSheet, View} from 'react-native';
import {responsiveWidth} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {DamageList, Header, Loader} from '../../Components';
import {IOS} from '../../Constants';
import {IState} from '../../Models';

import {Colors} from '../../Themes';

export interface Props {
  closeModal(): void;
  onDamageItemPressed(item: any): void;
  getData?(item?: any): void;
}

const DamageType: React.FC<Props> = ({
  closeModal,
  onDamageItemPressed,
  getData,
}) => {
  const getDamageList = useSelector(
    (state: IState) => state?.vehicle?.getDamageList
  );

  useEffect(() => {
    !!getDamageList?.data?.lenght === false
      ? getData
        ? getData(false)
        : null
      : null;
  }, []);

  return (
    <View style={styles.container}>
      <Header
        title={'Damage type'}
        style={styles.header}
        onBackPress={closeModal}
      />

      {getDamageList?.loading ? (
        <Loader loading={true} />
      ) : (
        <DamageList
          list={getDamageList?.data}
          onDamageItemPressed={onDamageItemPressed}
        />
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
    width: responsiveWidth(100),
  },
  header: {
    backgroundColor: '#242227',
  },
});

export default DamageType;
