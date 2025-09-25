import {permissionAlert} from './Permissions';
import {PermissionRequest} from '../Constants';
import ImageCropPicker from 'react-native-image-crop-picker';

const imageFromPhone = (type) =>
  new Promise((resolve, reject) => {
    ImageCropPicker.openPicker({
      width: 300,
      mediaType: 'photo',
      height: 400,
      freeStyleCropEnabled: true,
      cropping: true,
    })
      .then((image) => {
        resolve(image.path ? image.path : image?.mime);
      })
      .catch(reject);
  });

const getImage = async (type) => {
  const openModal = async () => {
    try {
      let res = await imageFromPhone(type);

      return {
        success: true,
        imageData: res,
      };
    } catch (error) {
      if (error?.code === 'E_NO_LIBRARY_PERMISSION') {
        permissionAlert(PermissionRequest?.GALLERY);
      }
    }
  };

  return openModal();
};

const cropDocument = (data) =>
  new Promise((resolve, reject) => {
    ImageCropPicker.openCropper({
      path: data?.uri,
      width: responsiveWidth(1000),
      height: responsiveHeight(450),
      freeStyleCropEnabled: true,
      compressImageMaxWidth: responsiveWidth(500),
      compressImageMaxHeight: responsiveHeight(500),
    })
      .then((image) => {
        resolve(image.path ? {...data, uri: image.path} : image?.mime);
      })
      .catch((err) => {
        reject(err);
      });
  });

export {getImage, cropDocument};
