import {useEffect, useRef} from 'react';
import {navigation as NavigationRef} from '../Constants';

const useAddPreviousScreenInStack = () => {
  //Preveiously was using just this NavigationRef.addPreviousScreen(screeName, flowType);
  //had to create it because if we directly go to step 7 and quickly goBack the issue was i added timeout in NavigationRef>>addPreviousScreen I could not clear that interval
  //that is why created this hooks
  const timeOutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    return stopTimeOutListener;
  }, []);

  const stopTimeOutListener = () => {
    clearTimeout(timeOutRef.current);
  };

  const useAddThisScreenInStack = (screeName: string, flowType: string) => {
    timeOutRef.current = setTimeout(() => {
      NavigationRef.addPreviousScreen(screeName, flowType);
    }, 600);
  };

  return useAddThisScreenInStack;
};

export default useAddPreviousScreenInStack;
