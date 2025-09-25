import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {FONT_SIZE} from '../../Constants';
import {TickWhite, WhiteValidation} from '../../Images/SVGIcons/SvgIcons';

export interface Props {
  FirstNameError: any;
  LastNameError: any;
  EmailError: any;
  PasswordError: any;
}

const Validation = ({
  FirstNameError,
  LastNameError,
  EmailError,
  PasswordError,
}: any) => {
  const validate = (Icons: any) => {
    return (
      <TouchableOpacity style={styles.EditView}>
        <Icons width={FONT_SIZE.x1Large} height={FONT_SIZE.x1Large} />
      </TouchableOpacity>
    );
  };

  return FirstNameError === '' ||
    LastNameError === '' ||
    EmailError === '' ||
    PasswordError === ''
    ? validate(TickWhite)
    : FirstNameError !== '' ||
      LastNameError !== '' ||
      EmailError !== '' ||
      PasswordError !== ''
    ? validate(WhiteValidation)
    : null;
};

// styles
const styles = StyleSheet.create({
  EditView: {
    width: '10%',
    position: 'absolute',
    right: 0,
  },
});

export default Validation;
