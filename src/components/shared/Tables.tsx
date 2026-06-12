import { useSelector, useDispatch } from "react-redux";
import { useAtom } from "jotai";
import { useData } from "../../store/todoZustand";
import { dataAtom, DeleteAtom, checkuser } from "../../store/todoAtom";
import { Deleteuser } from "../../reducer/todoslice";
import type { RootState } from "../../store/store";
import { EditDialog } from "./EditDialog";
import { DeleteDialog } from "./DeleteDialog";
import { InfoDialog } from "./InfoDialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

export function Tables() {
  const dispatch = useDispatch();
  const reduxUsers = useSelector((state: RootState) => state.Todo.data);
  const zustandUsers = useData((state) => state.user);
  const [jotaiUsers] = useAtom(dataAtom);
  const [, deleteAtomUser] = useAtom(DeleteAtom);
  const [, toggleStatus] = useAtom(checkuser);
  const { Deleteusers } = useData();

  const handleDelete = (id: number) => {
    dispatch(Deleteuser(id));
    Deleteusers(id);
    deleteAtomUser(id);
  };

  const combinedUsers = reduxUsers.map((reduxUser) => {
    const zustandUser = zustandUsers.find((u) => u.id === reduxUser.id) || {
      id: reduxUser.id,
      job: "N/A",
      age: "N/A",
    };
    const jotaiUser = jotaiUsers.find((u) => u.id === reduxUser.id) || {
      id: reduxUser.id,
      status: false,
      role: "N/A",
    };
    return {
      redux: reduxUser,
      zustand: zustandUser,
      jotai: { ...jotaiUser, id: reduxUser.id },
    };
  });

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[50px] pl-6 py-4"></TableHead>
          <TableHead className="w-[200px] py-4">User</TableHead>
          <TableHead className="py-4">Company</TableHead>
          <TableHead className="py-4">Age</TableHead>
          <TableHead className="py-4">Role</TableHead>
          <TableHead className="py-4">Status</TableHead>
          <TableHead className="text-right pr-6 py-4">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {combinedUsers.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={7}
              className="text-center py-8 text-muted-foreground"
            >
              No users found.
            </TableCell>
          </TableRow>
        ) : (
          combinedUsers.map((user) => (
            <TableRow
              key={user.redux.id}
              className="group hover:bg-muted/30 transition-colors"
            >
              <TableCell className="pl-6 py-4">
                <input
                  type="checkbox"
                  checked={user.jotai.status}
                  onChange={() => toggleStatus(user.jotai.id)}
                  className="h-4 w-4 rounded border-input bg-background accent-primary cursor-pointer transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </TableCell>
              <TableCell className="font-medium py-4">
                <div className="flex flex-col">
                  <span className="text-foreground font-semibold">
                    {user.redux.name} {user.redux.surname}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ID: {user.redux.id}
                  </span>
                </div>
              </TableCell>
              <TableCell className="py-4 text-muted-foreground">
                {user.zustand.job}
              </TableCell>
              <TableCell className="py-4 text-muted-foreground">
                {user.zustand.age}
              </TableCell>
              <TableCell className="py-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                  {user.jotai.role}
                </span>
              </TableCell>
              <TableCell className="py-4">
                <button
                  onClick={() => toggleStatus(user.jotai.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-all border border-transparent hover:scale-102 active:scale-98 select-none"
                  style={{
                    backgroundColor: user.jotai.status
                      ? "oklch(0.92 0.12 140 / 15%)"
                      : "oklch(0.92 0.02 0 / 10%)",
                    color: user.jotai.status
                      ? "oklch(0.62 0.15 140)"
                      : "oklch(0.5 0.02 0)",
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full transition-transform duration-200"
                    style={{
                      backgroundColor: user.jotai.status
                        ? "oklch(0.62 0.15 140)"
                        : "oklch(0.5 0.02 0)",
                    }}
                  />
                  {user.jotai.status ? "Active" : "Inactive"}
                </button>
              </TableCell>
              <TableCell className="text-right pr-6 py-4">
                <div className="flex items-center justify-end gap-3">
                  <InfoDialog user={user} />
                  <EditDialog user={user} />
                  <DeleteDialog
                    onConfirm={() => handleDelete(user.redux.id)}
                    userName={`${user.redux.name} ${user.redux.surname}`}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
