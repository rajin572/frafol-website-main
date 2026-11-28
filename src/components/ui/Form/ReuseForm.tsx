"use client";
import { cn } from "@/lib/utils";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form } from "antd";
import { ReactNode } from "react";
import { toast } from "sonner";

type ReusableFormProps = {
  form?: any;
  children: ReactNode;
  defaultValues?: any;
  className?: string;
  handleFinish: (values: any) => void;
  onValuesChange?: (changedValues: any, allValues: any) => void; // ✅ new
  // Also show the first validation error as a toast when the form is submitted with invalid fields
  // (the red text under each field stays). Pass false for a form that should not toast.
  errorToast?: boolean;
};

const ReusableForm = ({
  form,
  children,
  defaultValues,
  className,
  handleFinish,
  onValuesChange, // ✅ new
  errorToast = true,
}: ReusableFormProps) => {
  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={defaultValues}
      onFinish={handleFinish}
      onFinishFailed={({ errorFields }) => {
        const message = errorFields[0]?.errors?.[0];
        // One shared id: submitting again replaces the toast instead of stacking another one.
        if (errorToast && message) toast.error(message, { id: "form-validation", duration: 3000 });
      }}
      onValuesChange={onValuesChange} // ✅ allow value tracking
      className={cn("space-y-1", className)}
      validateTrigger="onSubmit"
    >
      {children}
    </Form>
  );
};

export default ReusableForm;
