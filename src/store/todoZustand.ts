import {create} from "zustand"
interface IUser{
    id:number,
    job:string,
    age:string
}

interface IData{
    user:IUser[],
    Deleteusers:(id:number) =>void
    AddUsers:(user:IUser) =>void
    Editusers:(updatusers:IUser) =>void
}

export const useData = create<IData>((set) => ({
    user:[
        {id:1,job:"Google",age:"28"},
        {id:2,job:"Meta",age:"24"},
        {id:3,job:"Microsoft",age:"30"}
    ],

    Deleteusers: (id) => set((state) => ({user: state.user.filter((users) => users.id != id)})),
    AddUsers: (users) => set((state) => ({user: [...state.user,users]})),
    Editusers: (updatuers) => set((state) => ({user: state.user.map((users) => users.id == updatuers.id ? updatuers : users)}))
}))