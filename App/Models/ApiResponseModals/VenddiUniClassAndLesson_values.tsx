

export interface ClassAndLessonsValue {
    id: number,
    name: string,
    description: string,
    order: number,
    moduleId: number,
    vuModule: string,
    vuLessons: Array<vuLessons>
    lessonsInThisClass: number,
    lessonsCompletedInThisClass: number,
    isDeleted: boolean,
    createdBy: number,
    updatedBy: number,
    createdDate: Date,
    updatedDate: Date


}
interface vuLessons {
    id: number,
    name: string,
    description: string,
    videoLink: string,
    order: number,
    lessonDuration: Time,
    isActive: boolean,
    classId: number,
    vuQuizzes: string,
    vuUserLessons: number,
    isLessonCompletedForThisUser: boolean,
    className: string,
    moduleName: string,
    moduleId: number,
    isDeleted: boolean,
    createdBy: number,
    updatedBy: number,
    createdDate: Date,
    updatedDate: Date

}
export interface getNextAndPreLesson {
    id: number,
    name: String,
    description: String,
    videoLink: String,
    order: number,
    lessonDuration: String,
    isActive: boolean,
    classId: number,
    vuClass: number,
    vuQuizzes: number,
    vuUserLessons: number,
    isLessonCompletedForThisUser: boolean,
    className: String,
    moduleName: String,
    moduleId: number,
    isDeleted: boolean,
    createdBy: number,
    updatedBy: number,
    createdDate: Date,
    updatedDate: Date,
    listResult: number,
    isSuccess: boolean


}
export interface getLessonQuiz {

    id: number,
    quizText: String,
    correctAnswere: String,
    order: number,
    lessonId: number,
    vuLesson: number,
    isDeleted: boolean,
    createdBy: number,
    updatedBy: number,
    createdDate: Date,
    updatedDate: Date,
    listResult: number,
    isSuccess: boolean

}