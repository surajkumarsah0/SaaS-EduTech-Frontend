export interface IInitialUserData{
    name: string,
    id:number,
    count:number,
    role:string
}
export interface IInitialStudentData{
    name:string,
    id:string
}
export interface IInitialTeacherData{
  teacherName:string | null,
        teacherPassword:string | null,
}
export interface IInitialInstituteData{
    name:string
}