import React from 'react';
import {RefreshControl as RNRefreshControl, StyleSheet} from 'react-native';
import {Colors} from '../../Themes';

export interface Props {
  refreshing: boolean;
  onRefresh(): void;
  tintColor: string;
  progressBackgroundColor: string;
}

const RefreshControl: React.FC<Props> = ({
  refreshing,
  onRefresh,
  progressBackgroundColor,
  tintColor,
}) => {
  return (
    <RNRefreshControl
      tintColor={tintColor}
      progressBackgroundColor={progressBackgroundColor}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
};

RefreshControl.defaultProps = {
  tintColor: Colors.white,

  progressBackgroundColor: Colors.tabBarColor,
  refreshing: false,
  onRefresh: () => {},
};

// styles
const styles = StyleSheet.create({});

export default RefreshControl;
