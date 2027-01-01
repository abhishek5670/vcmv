"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  CircleHelp,
  ClipboardCheck,
  FileWarning,
  Mail,
  Phone,
  Plane,
  Receipt,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { contactTopics } from "@/content/site-content";
import type { TeamMember } from "@/content/team-content";
import { WHATSAPP_NUMBER } from "@/lib/contact";
import { cn } from "@/lib/utils";

const topicIcons: Record<string, LucideIcon> = {
  "Direct Tax": Calculator,
  "GST & Indirect Tax": Receipt,
  "Audit & Assurance": ClipboardCheck,
  "Tax Litigation": FileWarning,
  "Business Valuation": Scale,
  "India Entry": Plane,
};

const whoOptions = ["Myself or my family", "My business", "A company outside India"];
const whenOptions = ["Urgent, I have a deadline", "Within a month", "No hurry, just asking"];
const replyOptions = [
  { value: "Phone call", Icon: Phone },
  { value: "WhatsApp", Icon: IconBrandWhatsapp },
  { value: "Email", Icon: Mail },
];

const steps = ["Topic", "Details", "Contact"];

const fieldClass =
  "mt-1.5 w-full rounded-2xl border border-vcmv-taupe/50 bg-white px-4 py-3.5 text-lg transition-colors duration-200 placeholder:text-vcmv-taupe/80 hover:border-vcmv-taupe focus:border-vcmv-charcoal aria-invalid:border-[#a93226]";
const primaryClass =
  "inline-flex min-h-14 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-vcmv-charcoal px-5 text-lg font-medium text-vcmv-ivory transition-[background-color,scale] duration-300 hover:bg-vcmv-taupe active:scale-[0.98]";

/** A question answered by tapping one of a few large buttons. */
function Choice({
  legend,
  name,
  options,
  value,
  onChange,
  columns,
}: {
  legend: string;
  name: string;
  options: { value: string; Icon?: React.ElementType }[];
  value: string;
  onChange: (value: string) => void;
  columns: string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-lg font-medium">{legend}</legend>
      <div className={cn("mt-2 grid gap-2", columns)}>
        {options.map(({ value: option, Icon }) => (
          <label
            key={option}
            className="flex min-h-13 cursor-pointer items-center gap-2.5 rounded-2xl border border-vcmv-taupe/35 bg-white px-4 py-2 font-medium leading-tight transition-colors duration-200 hover:border-vcmv-taupe has-checked:border-vcmv-charcoal has-checked:bg-vcmv-charcoal has-checked:text-vcmv-ivory has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-vcmv-gold"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            {Icon ? (
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
            ) : (
              <span
                aria-hidden="true"
                className={cn(
                  "grid h-5 w-5 shrink-0 place-items-center rounded-full border",
                  value === option ? "border-vcmv-gold bg-vcmv-gold text-vcmv-ink" : "border-vcmv-taupe/60"
                )}
              >
                {value === option && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </span>
            )}
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const openMessage = (by: "WhatsApp" | "email", href: string) => {
  if (by === "WhatsApp") window.open(href, "_blank", "noopener,noreferrer");
  else window.location.href = href;
};

/** Three short steps in plain words. The answers are sent as one WhatsApp message or email. */
export default function EnquiryForm({
  topic,
  onTopic,
  step,
  onStep,
  partner,
}: {
  topic: string;
  onTopic: (service: string) => void;
  step: number;
  onStep: (step: number) => void;
  partner: TeamMember;
}) {
  const [answers, setAnswers] = useState({ who: "", when: "", message: "", name: "", phone: "", reply: "Phone call", email: "" });
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [sent, setSent] = useState<{ by: "WhatsApp" | "email"; href: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const set = (key: keyof typeof answers) => (value: string) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    if (key in errors || key === "reply") setErrors((e) => ({ ...e, [key === "reply" ? "email" : key]: undefined }));
  };
  const go = (next: number) => {
    moved.current = true;
    onStep(next);
  };

  // After Next or Back, start at the top of the new step
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    title.current?.focus();
  }, [step, sent]);

  const chosen = contactTopics.find((t) => t.service === topic);

  const check = () => {
    const found: typeof errors = {};
    if (!answers.name.trim()) found.name = "Please type your name.";
    const digits = answers.phone.replace(/\D/g, "").length;
    if (digits < 10 || digits > 15) found.phone = "Please type your full mobile number, for example 98765 43210.";
    if (answers.reply === "Email" && !/^\S+@\S+\.\S+$/.test(answers.email.trim()))
      found.email = "Please type your email, for example name@gmail.com.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) form.current?.querySelector<HTMLElement>(`#enquiry-${first}`)?.focus();
    return !first;
  };

  const text = [
    `Name: ${answers.name.trim()}`,
    `Mobile: ${answers.phone.trim()}`,
    answers.reply === "Email" ? `Email: ${answers.email.trim()}` : "",
    `Reply by: ${answers.reply}`,
    `Help with: ${chosen?.label ?? "Not sure"}`,
    answers.who && `For: ${answers.who}`,
    answers.when && `When: ${answers.when}`,
    `Partner: ${partner.name}`,
    answers.message.trim() && `Details: ${answers.message.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  const send = (by: "WhatsApp" | "email") => {
    if (!check()) return;
    const href =
      by === "WhatsApp"
        ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Enquiry from the V C M V website\n\n${text}`)}`
        : `mailto:${partner.email}?subject=${encodeURIComponent(`Website enquiry: ${chosen?.label ?? "General"}`)}&body=${encodeURIComponent(text)}`;
    // Counts that the form was sent, never what was typed
    (window as { gtag?: (...args: unknown[]) => void }).gtag?.("event", by === "WhatsApp" ? "form_whatsapp" : "form_email");
    openMessage(by, href);
    moved.current = true;
    setSent({ by, href });
  };

  const titleClass = "text-[1.65rem] leading-tight outline-none sm:text-3xl";
  const back = (
    <button
      type="button"
      onClick={() => go(step - 1)}
      className="inline-flex min-h-14 cursor-pointer items-center gap-2 rounded-full border border-vcmv-charcoal/30 px-5 text-lg font-medium transition-colors duration-300 hover:border-vcmv-charcoal"
    >
      <ArrowLeft aria-hidden="true" className="h-5 w-5" />
      Back
    </button>
  );

  if (sent)
    return (
      <div className="flex min-w-0 flex-col justify-center rounded-[1.75rem] bg-vcmv-ivory p-6 text-vcmv-charcoal sm:p-10">
        <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-vcmv-gold">
          <Check className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <h2 ref={title} tabIndex={-1} className={cn(titleClass, "mt-5")}>
          One last step: press send in {sent.by === "WhatsApp" ? "WhatsApp" : "your email app"}.
        </h2>
        <p className="mt-3 max-w-[46ch] text-lg text-vcmv-taupe">
          {sent.by === "WhatsApp"
            ? "WhatsApp has opened with your answers already written. We receive them once you press the send arrow there."
            : "Your email app has opened with your answers already written. We receive them once you press send there."}
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          {/* A button, not a link: Analytics records link addresses, and this one holds the visitor's details */}
          <button
            type="button"
            onClick={() => openMessage(sent.by, sent.href)}
            className={cn(primaryClass, "flex-none whitespace-nowrap sm:flex-1")}
          >
            It did not open. Try again
          </button>
          <button
            type="button"
            onClick={() => {
              setSent(null);
              go(2);
            }}
            className="min-h-14 cursor-pointer rounded-full border border-vcmv-charcoal/30 px-6 text-lg font-medium transition-colors duration-300 hover:border-vcmv-charcoal"
          >
            Change my answers
          </button>
        </div>
      </div>
    );

  return (
    <form
      ref={form}
      id="enquiry"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (step === 2) send("WhatsApp");
        else go(step + 1);
      }}
      className="flex min-w-0 scroll-mt-24 flex-col rounded-[1.75rem] bg-vcmv-ivory p-4 text-vcmv-charcoal sm:p-7"
    >
      <ol className="grid grid-cols-3 gap-2" aria-label="Steps">
        {steps.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined}>
            <span aria-hidden="true" className="block h-1.5 overflow-hidden rounded-full bg-vcmv-cream">
              <span
                className={cn(
                  "block h-full origin-left rounded-full bg-vcmv-taupe transition-transform duration-500 ease-(--ease-out-quint)",
                  i > step && "scale-x-0"
                )}
              />
            </span>
            <span className={cn("mt-1.5 block text-[0.95rem]", i === step ? "font-medium" : "text-vcmv-taupe")}>
              {i + 1}. {label}
            </span>
          </li>
        ))}
      </ol>

      <div key={step} className="mt-5 flex flex-1 flex-col motion-safe:animate-fade-up">
        {step === 0 && (
          <>
            <h2 ref={title} tabIndex={-1} className={titleClass}>
              What do you need help with?
            </h2>
            <p className="mt-1.5 text-lg text-vcmv-taupe">Tap one to continue.</p>
            <ul className="mt-4 grid flex-1 grid-cols-2 gap-2 sm:gap-2.5">
              {contactTopics.map((t) => {
                const Icon = topicIcons[t.service] ?? CircleHelp;
                return (
                  <li key={t.service} className="last:odd:col-span-2">
                    <button
                      type="button"
                      aria-pressed={topic === t.service}
                      onClick={() => {
                        onTopic(t.service);
                        go(1);
                      }}
                      className={cn(
                        "flex h-full w-full cursor-pointer flex-col gap-2 rounded-2xl border bg-white p-3.5 text-left transition-[border-color,background-color,scale] duration-300 hover:border-vcmv-charcoal hover:bg-vcmv-cream/50 active:scale-[0.98] sm:flex-row sm:items-center sm:gap-3.5 sm:p-4",
                        topic === t.service ? "border-vcmv-charcoal" : "border-vcmv-taupe/30"
                      )}
                    >
                      <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-vcmv-cream text-vcmv-charcoal">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span>
                        <span className="block text-lg font-medium leading-tight">{t.label}</span>
                        <span className="mt-0.5 block text-[0.95rem] leading-snug text-vcmv-taupe">{t.hint}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}

        {step === 1 && (
          <>
            <h2 ref={title} tabIndex={-1} className={titleClass}>
              Tell us a little more.
            </h2>
            <div className="mt-5 grid flex-1 content-start gap-5">
              <Choice
                legend="Who is this for?"
                name="who"
                options={whoOptions.map((value) => ({ value }))}
                value={answers.who}
                onChange={set("who")}
                columns="sm:grid-cols-3"
              />
              <Choice
                legend="When do you need help?"
                name="when"
                options={whenOptions.map((value) => ({ value }))}
                value={answers.when}
                onChange={set("when")}
                columns="sm:grid-cols-3"
              />
              <div>
                <label htmlFor="enquiry-message" className="text-lg font-medium">
                  What happened, in your own words? <span className="font-normal text-vcmv-taupe">(optional)</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  placeholder={`Example: ${chosen?.example ?? "I am not sure what I need. Please call me."}`}
                  value={answers.message}
                  onChange={(e) => set("message")(e.target.value)}
                  className={cn(fieldClass, "resize-none")}
                />
              </div>
            </div>
            <div className="mt-5 flex gap-2.5">
              {back}
              <button type="submit" className={primaryClass}>
                Next
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 ref={title} tabIndex={-1} className={titleClass}>
              How can we reach you?
            </h2>
            <div className="mt-5 grid flex-1 content-start gap-5">
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
                {(
                  [
                    { key: "name", label: "Your name", type: "text", autoComplete: "name", placeholder: "" },
                    { key: "phone", label: "Mobile number", type: "tel", autoComplete: "tel", placeholder: "98765 43210" },
                  ] as const
                ).map(({ key, label, ...input }) => (
                  <div key={key}>
                    <label htmlFor={`enquiry-${key}`} className="text-lg font-medium">
                      {label}
                    </label>
                    <input
                      {...input}
                      id={`enquiry-${key}`}
                      required
                      aria-invalid={!!errors[key]}
                      aria-describedby={errors[key] ? `enquiry-${key}-error` : undefined}
                      value={answers[key]}
                      onChange={(e) => set(key)(e.target.value)}
                      className={fieldClass}
                    />
                    {errors[key] && (
                      <p id={`enquiry-${key}-error`} role="alert" className="mt-1.5 font-medium leading-snug text-[#a93226]">
                        {errors[key]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <Choice
                legend="How should we reply?"
                name="reply"
                options={replyOptions}
                value={answers.reply}
                onChange={set("reply")}
                columns="sm:grid-cols-3"
              />
              {answers.reply === "Email" && (
                <div className="motion-safe:animate-fade-up">
                  <label htmlFor="enquiry-email" className="text-lg font-medium">
                    Email address
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="name@gmail.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "enquiry-email-error" : undefined}
                    value={answers.email}
                    onChange={(e) => set("email")(e.target.value)}
                    className={fieldClass}
                  />
                  {errors.email && (
                    <p id="enquiry-email-error" role="alert" className="mt-1.5 font-medium leading-snug text-[#a93226]">
                      {errors.email}
                    </p>
                  )}
                </div>
              )}
            </div>
            <div className="mt-5 flex gap-2.5">
              {back}
              <button type="submit" className={cn(primaryClass, "whitespace-nowrap px-3")}>
                <IconBrandWhatsapp aria-hidden="true" className="h-6 w-6 max-[359px]:hidden" stroke={1.75} />
                <span>
                  Send<span className="max-[389px]:sr-only"> on WhatsApp</span>
                </span>
              </button>
            </div>
            <p className="mt-3 leading-snug text-vcmv-taupe">
              WhatsApp opens with your answers written for you. Just press send.{" "}
              <button
                type="button"
                onClick={() => send("email")}
                className="min-h-8 cursor-pointer font-medium text-vcmv-charcoal underline underline-offset-4"
              >
                No WhatsApp? Send by email
              </button>
            </p>
          </>
        )}
      </div>
    </form>
  );
}
