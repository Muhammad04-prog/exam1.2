import { useFormik } from "formik";
import { useAtom } from "jotai";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Field, FieldGroup } from "../ui/field";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Adduser } from "../../reducer/todoslice";
import { AddAtom } from "../../store/todoAtom";
import { useData } from "../../store/todoZustand";

export function AddDialog() {
  const dispatch = useDispatch();
  const [, Additems] = useAtom(AddAtom);
  const { AddUsers } = useData();

  const [open, setOpen] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      surname: "",
      job: "",
      age: "",
      role: "",
    },
    onSubmit(values) {
      const id = Date.now();
      dispatch(Adduser({ id, name: values.name, surname: values.surname }));
      AddUsers({ id, job: values.job, age: values.age });
      Additems({ id, status: true, role: values.role });

      formik.resetForm();
      setOpen(false);
    },
  });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="font-medium bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs cursor-pointer px-4 py-2 rounded-lg">
          Add User
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={formik.handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Add New Profile
            </DialogTitle>
          </DialogHeader>
          <FieldGroup className="py-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field className="flex flex-col gap-1.5">
                <Label
                  htmlFor="name-1"
                  className="text-sm font-medium text-foreground"
                >
                  Name
                </Label>
                <Input
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  id="name-1"
                  name="name"
                  placeholder="John"
                  className="w-full bg-background"
                />
              </Field>
              <Field className="flex flex-col gap-1.5">
                <Label
                  htmlFor="surname-1"
                  className="text-sm font-medium text-foreground"
                >
                  Surname
                </Label>
                <Input
                  value={formik.values.surname}
                  onChange={formik.handleChange}
                  id="surname-1"
                  name="surname"
                  placeholder="Doe"
                  className="w-full bg-background"
                />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field className="flex flex-col gap-1.5">
                <Label
                  htmlFor="role-1"
                  className="text-sm font-medium text-foreground"
                >
                  Role
                </Label>
                <Input
                  value={formik.values.role}
                  onChange={formik.handleChange}
                  id="role-1"
                  name="role"
                  placeholder="Admin, Developer"
                  className="w-full bg-background"
                />
              </Field>
              <Field className="flex flex-col gap-1.5">
                <Label
                  htmlFor="age-1"
                  className="text-sm font-medium text-foreground"
                >
                  Age
                </Label>
                <Input
                  value={formik.values.age}
                  onChange={formik.handleChange}
                  id="age-1"
                  name="age"
                  placeholder="25"
                  className="w-full bg-background"
                />
              </Field>
            </div>
            <Field className="flex flex-col gap-1.5">
              <Label
                htmlFor="job-1"
                className="text-sm font-medium text-foreground"
              >
                Company
              </Label>
              <Input
                value={formik.values.job}
                onChange={formik.handleChange}
                id="job-1"
                name="job"
                placeholder="Google"
                className="w-full bg-background"
              />
            </Field>
          </FieldGroup>
          <DialogFooter className="mt-2 flex justify-end gap-2">
            <DialogClose asChild>
              <Button variant="outline" className="cursor-pointer">
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
            >
              Save profile
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
