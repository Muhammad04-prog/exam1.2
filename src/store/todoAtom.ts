import { atom } from "jotai"

export interface Idata {
    id: number,
    status: boolean,
    role: string
}

export const dataAtom = atom<Idata[]>([
    {
        id: 1,
        status: true,
        role: "Admin"
    },
    {
        id: 2,  
        status: false,
        role: "User"
    },
    {
        id: 3,  
        status: true,
        role: "Moderator"
    },
])

export const DeleteAtom = atom(null,(get,set,id) => {
    set(dataAtom,get(dataAtom).filter((user) => user.id != id))
})

export const AddAtom = atom(null,(get,set,users: Idata) => {
    set(dataAtom,[...get(dataAtom),users])
})

export const EditAtom = atom(null,(get,set,updatuser:Idata) => {
    set(dataAtom,get(dataAtom).map((user) => user.id == updatuser.id ? updatuser : user))
})

export const checkuser = atom(null,(get,set,id) => {
    set(dataAtom,get(dataAtom).map((user) => user.id == id ? {...user,status:!user.status} : user))
})