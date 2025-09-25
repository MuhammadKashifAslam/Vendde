import { ReduxValues } from '../ReduxValues';
import { VenddeUniModules } from '../IVenddeUniModules';
import { ClassAndLessonsValue, getNextAndPreLesson, getLessonQuiz } from '../ApiResponseModals/VenddiUniClassAndLesson_values'

interface VenddeUniModule extends ReduxValues {
  data: VenddeUniModules;
}

interface VenddeUniClassesAndLessons extends ReduxValues {
  data: ClassAndLessonsValue;
}
interface getNext_Pre_Lessons extends ReduxValues {
  data: getNextAndPreLesson
}
interface getQuizOfLessons extends ReduxValues {
  data: getLessonQuiz
}


export interface VenddeUniversity_types {
  getAllModule: VenddeUniModule;
  getAllClassesByModuleId: VenddeUniClassesAndLessons;
  getAllLessonByClassId: ReduxValues;
  getNextLesson: getNext_Pre_Lessons;
  getPreviousLesson: getNext_Pre_Lessons;
  getLessonQuiz: getQuizOfLessons;
  setLessonQuiz: ReduxValues;
  addUpdateUserLesson: ReduxValues;
  merge: any;
}

