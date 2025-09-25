import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {CheckBox} from '..';

import {Fonts, Colors} from '../../Themes';

export const CheckBoxWithLabel = ({
  title = null,
  label_yes = null,
  label_no = null,
  titleStyle,
  checkboxContainer,
  label,
  checkboxStyle,
}) => {
  const [isSelected, setSelection] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      <View style={[styles.checkboxContainer, checkboxContainer]}>
        <Text style={[styles.label, label]}>{label_yes}</Text>
        <CheckBox
          value={true}
          onValueChange={setSelection}
          style={[styles.checkbox, checkboxStyle]}
        />
        {label_no && (
          <>
            <Text style={styles.label}>{label_no}</Text>
            <CheckBox
              value={true}
              onValueChange={setSelection}
              style={styles.checkbox}
            />
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: '5%',
  },
  checkboxContainer: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: 20,
    paddingLeft: '3%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkbox: {
    marginTop: 5,

    marginHorizontal: '5%',
  },
  label: {
    margin: 8,
    color: Colors.white,
    fontSize: 12,
    fontFamily: Fonts.regular,
    textTransform: 'uppercase',
  },
  title: {
    color: Colors.white,
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
});
