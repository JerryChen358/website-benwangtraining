/**
 * A form with required name and email fields and optional company and
 * website fields marked in their labels.
*/
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  company: z.string().optional(),
  email: z.email("Please enter a valid email address."),
  firstName: z.string().min(2, "First name must be at least 2 characters."),
  lastName: z.string().min(2, "Last name must be at least 2 characters."),
  website: z.url().optional().or(z.literal("")),
});

const FormWithOptionalFields = () => {
  const form = useForm({
    defaultValues: {
      company: "",
      email: "",
      firstName: "",
      lastName: "",
      website: "",
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
  };

  return (
    <form className="w-full max-w-md" onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <div className="grid grid-cols-2 gap-4">
          <Controller
            control={form.control}
            name="firstName"
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="form-with-optional-fields-first-name">
                  First Name
                </FieldLabel>
                <Input
                  {...field}
                  id="form-with-optional-fields-first-name"
                  placeholder="John"
                />
                <FieldError>{fieldState.error?.message}</FieldError>
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name="lastName"
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="form-with-optional-fields-last-name">
                  Last Name
                </FieldLabel>
                <Input
                  {...field}
                  id="form-with-optional-fields-last-name"
                  placeholder="Doe"
                />
                <FieldError>{fieldState.error?.message}</FieldError>
              </Field>
            )}
          />
        </div>
        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-with-optional-fields-email">
                Email
              </FieldLabel>
              <Input
                {...field}
                id="form-with-optional-fields-email"
                placeholder="john@example.com"
                type="email"
              />
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="company"
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-with-optional-fields-company">
                Company (Optional)
              </FieldLabel>
              <Input
                {...field}
                id="form-with-optional-fields-company"
                placeholder="Acme Inc"
              />
              <FieldDescription>Where do you work?</FieldDescription>
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="website"
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-with-optional-fields-website">
                Website (Optional)
              </FieldLabel>
              <Input
                {...field}
                id="form-with-optional-fields-website"
                placeholder="https://example.com"
                type="url"
              />
              <FieldDescription>
                Your personal or company website.
              </FieldDescription>
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />
        <Field orientation="horizontal">
          <Button type="submit">Save</Button>
        </Field>
      </FieldGroup>
    </form>
  );
};
 