import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Camera, useCameraDevices} from 'react-native-vision-camera';
import {ASYNC_VAR, FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {getFromAsyncStorage, saveInAsyncStorage} from '../../Utilities';
export interface Props {
  onPress?(x): void;
}

const cameraCircleSize = responsiveFontSize(4);

const cameraCircleSizeDifference = responsiveFontSize(0.8);

const CameraLens: React.FC<Props> = ({onPress}) => {
  const [cameraPosition, setCameraPosition]: any = useState<'back'>('back');
  const devices = useCameraDevices();

  const device = devices[cameraPosition];
  let reducedList = [];
  const matchesMyExpectationsNew = (d) => {
    if (d?.position === 'back') return d;
  };
  const matchesMyExpectations = (d) => {
    if (!reducedList.includes(d?.devices[0])) {
      reducedList.push(d?.devices[0]);

      return d;
    }
  };

  const [myCameraList, setmyCameraList] = useState([]);
  const [selectedCamera, setselectedCamera] = useState(null);
  const myfun = async () => {
    const devices = await Camera.getAvailableCameraDevices();
    const filtered: [] = devices.filter((d) => matchesMyExpectationsNew(d));
    const reducedList: [] = filtered.filter((d) => matchesMyExpectations(d));

    setmyCameraList(reducedList);
  };
  const [localLoading, setlocalLoading] = useState(true);
  useEffect(() => {
    setlocalLoading(true);
    myfun();
    setTimeout(() => {
      setlocalLoading(false);
    }, 1000);

    checkUserPrefferedCamera();
  }, []);

  const checkUserPrefferedCamera = async () => {
    const saveLensInAsync = await (
      await getFromAsyncStorage(ASYNC_VAR.Selected_Camera_Lens)
    ).value;

    if (saveLensInAsync) {
      setselectedCamera(saveLensInAsync);
      onPress(saveLensInAsync);
    }
  };

  const checkCamera = (x) => {
    return selectedCamera
      ? selectedCamera === x?.devices[0]
        ? true
        : false
      : device?.devices[0] === x?.devices[0]
      ? true
      : false;
  };
  const onPressCameraLens = (x: any) => {
    onPress(x.devices[0]);
    setselectedCamera(x.devices[0]);

    //It will save user preffered lens in local storage so that user don't have to reselect again and again!
    saveInAsyncStorage(ASYNC_VAR.Selected_Camera_Lens, x.devices[0]);
  };
  return (
    <View style={styles.container}>
      {localLoading
        ? null
        : myCameraList?.length && myCameraList?.length > 1
        ? myCameraList?.map((item: any, key: any) => {
            return (
              <TouchableOpacity
                disabled={checkCamera(item)}
                onPress={() => onPressCameraLens(item)}
                style={[
                  styles.circles,
                  checkCamera(item) ? styles.selectedCamera : null,
                ]}>
                <Text
                  style={[
                    styles.text,
                    checkCamera(item) ? styles.selectedCameraText : null,
                  ]}>
                  {key + 1}
                </Text>

                {checkCamera(item) ? (
                  <Text style={styles.selectedAlphabet}>x</Text>
                ) : null}
              </TouchableOpacity>
            );
          })
        : null}
    </View>
  );
};

export default CameraLens;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    // backgroundColor: '#A1948E',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: responsiveFontSize(5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  circles: {
    // padding: responsiveFontSize(1),
    borderRadius: cameraCircleSize - cameraCircleSizeDifference / 2,
    margin: responsiveFontSize(0.5),
    height: cameraCircleSize - cameraCircleSizeDifference,
    width: cameraCircleSize - cameraCircleSizeDifference,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  selectedCamera: {
    borderRadius: cameraCircleSize / 2,
    // margin: responsiveFontSize(1),
    height: cameraCircleSize,
    width: cameraCircleSize,
  },
  selectedCameraText: {
    color: Colors.yellow,
    fontSize: FONT_SIZE?.medium,
  },

  selectedAlphabet: {
    color: Colors.yellow,
    fontSize: FONT_SIZE?.ls,
    textAlign: 'center',
    alignSelf: 'center',
    fontFamily: Fonts?.bold,
  },
  text: {
    color: Colors.white,
    fontFamily: Fonts?.bold,
    fontSize: FONT_SIZE?.small,
    textAlign: 'center',
    alignSelf: 'center',
  },
});
