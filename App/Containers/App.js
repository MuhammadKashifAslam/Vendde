import React from 'react';
import {Provider} from 'react-redux';
import {ToastSystem} from '.';
import createStore from '../Redux';
import {VersionUpdate} from '.';
import RootContainer from './RootContainer';
import {ChatContextState} from '../Context';

const store = createStore();
export default () => {
  return (
    <Provider store={store}>
      <ChatContextState>
        <RootContainer />
        <ToastSystem />
        <VersionUpdate />
      </ChatContextState>
    </Provider>
  );
};
