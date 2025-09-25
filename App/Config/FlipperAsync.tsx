import React, {Component} from 'react';

let VeryExpensive: JSX.IntrinsicAttributes | null = null;

export default class Optimized extends Component<any, any> {
  state = {needsExpensive: false};

  componentDidMount = () => {
    // if (VeryExpensive == null && __DEV__) {
    //   VeryExpensive = require('rn-flipper-async-storage-advanced').default;
    // }

    this.setState(() => ({
      needsExpensive: true,
    }));
  };

  render() {
    return this.state.needsExpensive && __DEV__ ? <VeryExpensive /> : null;
  }
}
