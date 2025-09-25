import React from 'react';
import Toast, {ToastProps} from 'react-native-toast-message';
import {Toast as ToastUI} from '../../Components';

export const ToastConfig: any = {
  Success: (props: ToastProps) => (
    <ToastUI text1={props.type} {...(props ? props : null)} />
  ),

  Error: (props: ToastProps) => {
    return <ToastUI text1={props.type} {...(props ? props : null)} />;
  },

  Info: (props: ToastProps) => (
    <ToastUI text1={props.type} {...(props ? props : null)} />
  ),

  Warning: (props: ToastProps) => (
    <ToastUI text1={props.type} {...(props ? props : null)} />
  ),
};

const ToastSystem = () => {
  return (
    <Toast visibilityTime={2500} topOffset={0} config={ToastConfig} autoHide />
  );
};

export default ToastSystem;
