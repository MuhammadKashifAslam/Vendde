import {Venddor_Action_ModalTypes} from '../../Models';
import {UserData} from '../../Models/UserData';
import {Images} from '../../Themes';

const getMetaData = (
  user: UserData,
  connectedMuver: UserData,
  modalType: Venddor_Action_ModalTypes
) => {
  let res = {
    headerTitle: '',
    image: null,
    title: '',
    description: '',
    buttonText: '',
    isSwitchVenddor: false,
  };

  if (modalType === 'Match') {
    res.headerTitle = 'Match';
    res.image = Images?.venddorActionMatch;
    res.title = `You are about to connect with ${getName(user)}.`;
    res.description =
      'This Venddor will be responsible for your Vendde experience.';
    res.buttonText = `Match with ${getName(user)}`;
    return res;
  }

  if (modalType === 'UnMatch') {
    res.headerTitle = 'Unmatch';
    res.image = Images?.venddorActionSwitch;
    res.title = `You are about to unmatch from ${getName(user)}.`;
    res.description =
      'This Venddor will no longer be responsible for your Vendde experience.';
    res.buttonText = `Unmatch from ${getName(user)}`;
    return res;
  }

  if (modalType === 'SwitchVenddor') {
    res.headerTitle = 'Change Venddors';
    res.image = Images?.venddorActionSwitch;
    res.title = 'You are about to switch\nVenddors.';
    res.description = `Matching with ${getName(
      user
    )} will unmatch with ${getName(connectedMuver)}. ${getName(
      user
    )} will now be responsible for your Vendde experience.`;
    res.buttonText = `Match with ${getName(user)}`;

    res.isSwitchVenddor = true;
    res.previousVenddor = {
      title: 'Previous\nVenddor',
      image: connectedMuver?.venddorThumbnail || connectedMuver?.imageUrl || '',
      position: 1,
    };
    res.newVenddor = {
      title: 'New\nVenddor',
      image: user?.venddorThumbnail || user?.imageUrl || '',
      position: 2,
    };

    return res;
  }
};
const getName = (user: any) => {
  return user?.venddorName || `${user?.firstName} ${user?.lastName}`;
};

export {getMetaData, getName};
