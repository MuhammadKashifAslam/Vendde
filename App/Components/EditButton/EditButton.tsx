import React, {useState} from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {Edit, Tick} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';

export interface Props {
  size: number;
  onPress(value: any): void;
  type: any;
}

const EditButton: React.FC<Props> = ({size, onPress, type}) => {
  const [editable, seteditable] = useState(false);

  const onIconPressed = () => {
    seteditable((p) => !p);
    onPress(!editable);
  };
  return type === 'EditReview' ? (
    <TouchableOpacity style={styles.editIcon} onPress={onIconPressed}>
      {editable ? null : (
        <Edit color={Colors.white} height={size} width={size} />
      )}
    </TouchableOpacity>
  ) : (
    <TouchableOpacity style={styles.editIcon} onPress={onIconPressed}>
      {editable ? (
        <Tick color={Colors.white} width={size} height={size} />
      ) : (
        <Edit color={Colors.white} height={size} width={size} />
      )}
    </TouchableOpacity>
  );
};

EditButton.defaultProps = {
  size: responsiveFontSize(2),
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'grey',
  },
  editIcon: {
    padding: responsiveHeight(1.5),
  },
});

export default EditButton;
