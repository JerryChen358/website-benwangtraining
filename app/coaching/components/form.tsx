"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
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
  firstName: z.string().trim().min(1, "Must be at least 1 character."),
  lastName: z.string().trim().min(1, "Must be at least 1 character."),
  email: z.email("Please enter a valid email address."),
  height: z.string().trim().min(1, "Please state your height"),
  weight: z.string().trim().min(1,"Please state your body weight"),
  age: z.string().trim().regex(/^\d+$/, "Please enter a valid age").refine(
    (value) => Number(value) >= 1 && Number(value) <= 100,
    "Age must be between 1 and 100"
  ),
  gender: z.enum(["Male", "Female"]),
  goals: z.string().trim().min(20, "Tell us about your goals."),
  expectedServices: z.string().trim().optional(),
  additional: z.string().trim().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const CoachingForm = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const form = useForm<FormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      height: "",
      weight: "",
      age: "",
      gender: "Male",
      goals: "",
      expectedServices: "",
      additional: "",
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("sending");

    try {
      const message = [
        `Coaching goals: ${values.goals}`,
        `Height: ${values.height}`,
        `Weight: ${values.weight}`,
        `Age: ${values.age}`,
        `Gender: ${values.gender}`,

      ]
        .filter(Boolean)
        .join("\n");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${values.firstName} ${values.lastName}`,
          email: values.email,
          subject: "New coaching consultation request",
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to send form");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      className="w-full max-w-xl rounded-lg border border-white/20 bg-black/30 px-6 pt-6 pb-2"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <Controller
            control={form.control}
            name="firstName"
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="coaching-first-name">First Name</FieldLabel>
                <Input {...field} id="coaching-first-name" placeholder="John" />
                <FieldError>{fieldState.error?.message}</FieldError>
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name="lastName"
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="coaching-last-name">Last Name</FieldLabel>
                <Input {...field} id="coaching-last-name" placeholder="Wayne" />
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
              <FieldLabel htmlFor="coaching-email">Email</FieldLabel>
              <Input {...field} id="coaching-email" placeholder="john@example.com" type="email" />
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Controller
            control={form.control}
            name="height"
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="coaching-height">Height</FieldLabel>
                <Input
                  {...field}
                  id="coaching-height"
                  placeholder="cm"
                  inputMode="decimal"
                />
                <FieldError>{fieldState.error?.message}</FieldError>
              </Field>
            )}
          />

          <Controller
            control={form.control}
            name="weight"
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="coaching-weight">Weight</FieldLabel>
                <Input
                  {...field}
                  id="coaching-weight"
                  placeholder="kg"
                  inputMode="decimal"
                />
                <FieldError>{fieldState.error?.message}</FieldError>
              </Field>
            )}
          />

          <Controller
            control={form.control}
            name="age"
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="coaching-age">Age</FieldLabel>
                <Input
                  {...field}
                  id="coaching-age"
                  placeholder="Years"
                  type="number"
                  min={1}
                  max={120}
                />
                <FieldError>{fieldState.error?.message}</FieldError>
              </Field>
            )}
          />

          <Controller
            control={form.control}
            name="gender"
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="coaching-gender">Gender</FieldLabel>
                <select
                  {...field}
                  id="coaching-gender"
                  className="h-8 w-full min-w-0 rounded-lg border border-input bg-transparent 
                  px-2.5 text-sm text-white outline-none transition-colors focus-visible:border-ring 
                  focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none 
                  disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive 
                  aria-invalid:ring-3 aria-invalid:ring-destructive/20"
                >
                  <option className="bg-black" value="Male">Male</option>
                  <option className="bg-black" value="Female">Female</option>
                </select>
                <FieldError>{fieldState.error?.message}</FieldError>
              </Field>
            )}
          />
        </div>

        <Controller
          control={form.control}
          name="goals"
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="coaching-goals">Target</FieldLabel>
              <textarea
                {...field}
                id="coaching-goals"
                rows={5}
                className="w-full text-sm resize-y rounded-md border border-white/20 bg-black px-3 py-2 text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white"
                placeholder="Specificity helps. Include desired timeframe, training experience, and expected training frequency."
              />
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="goals"
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="coaching-goals">How can we help you?</FieldLabel>
              <textarea
                {...field}
                id="coaching-goals"
                rows={2}
                className="w-full text-sm resize-y rounded-md border border-white/20 bg-black px-3 py-2 text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white"
                placeholder="What services do you expect from us?"
              />
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="goals"
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="coaching-goals">Additional information</FieldLabel>
              <textarea
                {...field}
                id="coaching-goals"
                rows={2}
                className="w-full text-sm resize-y rounded-md border border-white/20 bg-black px-3 py-2 text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white"
                placeholder=""
              />
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        <Field orientation="horizontal">
          <Button type="submit" isLoading={status === "sending"} disabled={status === "sending"} className="w-full bg-white text-black hover:bg-white/90">
            {status === "sending" ? "Sending..." : "Submit Form"}
          </Button>
        </Field>
        {status === "success" && (
          <p className="text-sm text-emerald-400" role="status">Thanks! Your coaching inquiry has been sent.</p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-400" role="alert">We could not send your inquiry. Please try again or email us directly.</p>
        )}
      </FieldGroup>
      <p className="flex text-xs justify-center mt-4 text-white/75">We respond in 2 business days.</p>
    </form>
  );
};

export default CoachingForm;
 