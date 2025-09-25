import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, Header, Modal} from '../../../Components';
import {Colors} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';

export const BecomeVenddorSwitch = ({onRoleSelected, visible, closeModal}) => {
  const onSelect = (type) => {
    let data = {
      loginRole: type,
    };
    onRoleSelected(data);
    closeModal();
  };

  return (
    <View>
      <Modal closeModal={closeModal} visible={visible}>
        <View style={styles.container}>
          <Header
            style={styles.header}
            translucent
            onBackPress={closeModal}
            title={'CHOOSE YOUR ACCOUNT'}
          />

          <View>
            <Button
              title={'Member'}
              onPress={() => {
                onSelect('1');
              }}
              style={[styles.button, styles.buttonSecond]}
            />
            <Button
              title={'Venddor'}
              onPress={() => {
                onSelect('2');
              }}
              style={styles.button}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: responsiveHeight(35),
    backgroundColor: Colors.primary,
    width: responsiveWidth(95),
    justifyContent: 'space-between',
    paddingBottom: '5%',
    ...BORDERRADIUS,
  },
  header: {
    flexDirection: 'row-reverse',
    paddingLeft: '10%',
  },

  button: {
    backgroundColor: Colors.primaryButtonDark,
    marginVertical: '2%',
    marginHorizontal: '5%',
  },

  buttonSecond: {
    backgroundColor: Colors.primaryLight,
  },
});
