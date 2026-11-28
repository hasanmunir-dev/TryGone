"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle, Mail } from "lucide-react";
import { cn } from "cn";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { controlClass, Field } from "@/components/forms/field";
import { SelectControl } from "@/components/forms/select-control";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { submitInquiry, SubmissionError } from "@/lib/submit-inquiry";
import { budgetOptions, inquirySchema, serviceOptions, type InquiryInput } from "@/schemas/inquiry";

type Status = { state: "idle" } | { state: "sent"; email: string } | { state: "error"; message: string; mailto: string };

/** A pre-filled email so nobody has to retype their message if sending fails. */
function mailtoFallback(data: InquiryInput) {
  const service = serviceOptions.find((o) => o.value === data.service)?.label ?? "";
  const body = [
    data.message.slice(0, 1500),
    "",
    `Name: ${data.fullName}`,
    ...(data.company ? [`Company: ${data.company}`] : []),
    ...(data.phone ? [`Phone: ${data.phone}`] : []),
  ].join("\n");
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Project inquiry: ${service}`)}&body=${encodeURIComponent(body)}`;
}

function InquiryFormFields({ defaultService }: { defaultService: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { fullName: "", email: "", company: "", phone: "", service: defaultService, budget: "", message: "" },
  });

  useEffect(() => {
    startedAt.current = performance.now();
  }, []);

  // Keep the preselected service in step when the ?service= parameter changes.
  useEffect(() => {
    if (defaultService) setValue("service", defaultService);
  }, [defaultService, setValue]);

  useEffect(() => {
    if (status.state === "sent") resultRef.current?.focus();
  }, [status.state]);

  const onSubmit = async (data: InquiryInput) => {
    setStatus({ state: "idle" });
    try {
      await submitInquiry({
        ...data,
        website: honeypot.current?.value ?? "",
        elapsedMs: Math.round(performance.now() - startedAt.current),
      });
      setStatus({ state: "sent", email: data.email });
      reset();
      toast.success("Message sent");
    } catch (error) {
      const message = error instanceof SubmissionError ? error.message : "Something went wrong. Please try again.";
      setStatus({ state: "error", message, mailto: mailtoFallback(data) });
      toast.error("Your message wasn't sent", { description: message });
    }
  };

  if (status.state === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="flex flex-col items-start gap-5 py-10">
        <CircleCheck aria-hidden className="size-10 text-forest" />
        <h3 className="text-title text-ink">Thank you. Your message has been sent.</h3>
        <p className="text-muted-foreground">
          We&rsquo;ll reply to <strong className="font-medium text-ink">{status.email}</strong>.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            startedAt.current = performance.now();
            setStatus({ state: "idle" });
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    // Wrapped so the refs read by onSubmit are only touched inside the event.
    <form noValidate onSubmit={(event) => void handleSubmit(onSubmit)(event)} className="grid gap-5 sm:grid-cols-2">
      <Field label="Full name" error={errors.fullName?.message}>
        {(aria) => <input autoComplete="name" required {...aria} {...register("fullName")} className={cn(controlClass, "h-12")} />}
      </Field>
      <Field label="Work email" error={errors.email?.message}>
        {(aria) => <input type="email" autoComplete="email" required {...aria} {...register("email")} className={cn(controlClass, "h-12")} />}
      </Field>
      <Field label="Company name" optional error={errors.company?.message}>
        {(aria) => <input autoComplete="organization" {...aria} {...register("company")} className={cn(controlClass, "h-12")} />}
      </Field>
      <Field label="Phone number" optional error={errors.phone?.message}>
        {(aria) => <input type="tel" autoComplete="tel" {...aria} {...register("phone")} className={cn(controlClass, "h-12")} />}
      </Field>
      <Field label="Service interested in" error={errors.service?.message}>
        {(aria) => (
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <SelectControl
                {...aria}
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                triggerRef={field.ref}
                placeholder="Choose a service"
                options={serviceOptions}
              />
            )}
          />
        )}
      </Field>
      <Field label="Project budget" optional error={errors.budget?.message}>
        {(aria) => (
          <Controller
            control={control}
            name="budget"
            render={({ field }) => (
              <SelectControl
                {...aria}
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                triggerRef={field.ref}
                placeholder="Select a range"
                options={budgetOptions}
              />
            )}
          />
        )}
      </Field>
      <Field label="Project details" error={errors.message?.message} className="sm:col-span-2">
        {(aria) => (
          <textarea
            rows={5}
            required
            placeholder="What are you trying to build, fix or explore?"
            {...aria}
            {...register("message")}
            className={cn(controlClass, "min-h-32 resize-y py-3")}
          />
        )}
      </Field>

      {/* Honeypot: off-screen and skipped by keyboard and assistive technology. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status.state === "error" && (
        <div role="alert" className="flex gap-3 rounded-(--radius) border border-destructive/40 bg-destructive/5 p-4 sm:col-span-2">
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-destructive" />
          <div className="text-sm text-ink">
            <p className="font-medium">Your message wasn&rsquo;t sent.</p>
            <p className="mt-1 text-muted-foreground">{status.message} Your details are still in the form.</p>
            <a href={status.mailto} className="mt-3 inline-flex items-center gap-2 font-medium text-forest-deep underline underline-offset-4">
              <Mail aria-hidden className="size-4" />
              Email it to {siteConfig.email}
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <LoaderCircle aria-hidden className="animate-spin" />
              Sending…
            </>
          ) : (
            "Let's Build Something"
          )}
        </Button>
        <p className="max-w-xs text-sm text-muted-foreground">
          We use these details to reply to you. See our{" "}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

function PreselectedForm() {
  const requested = useSearchParams().get("service");
  const defaultService = serviceOptions.some((o) => o.value === requested) ? (requested as string) : "";
  return <InquiryFormFields defaultService={defaultService} />;
}

export function InquiryForm() {
  return (
    <Suspense fallback={<InquiryFormFields defaultService="" />}>
      <PreselectedForm />
    </Suspense>
  );
}
