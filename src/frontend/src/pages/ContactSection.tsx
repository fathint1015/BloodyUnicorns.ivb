import { useSubmitContact } from "@/hooks/useContactForm";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { ContactInput } from "@/types";
import { useState } from "react";

const INITIAL_FORM: ContactInput = {
  name: "",
  brandCompany: "",
  phone: "",
  email: "",
  message: "",
};

const RED_GLOW =
  "0 0 12px 2px rgba(255,26,26,0.35), 0 0 24px 4px rgba(255,26,26,0.12)";

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

interface FieldProps {
  id: string;
  name: keyof ContactInput;
  label: string;
  type?: string;
  required?: boolean;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  ocid: string;
}

function FormField({
  id,
  name,
  label,
  type = "text",
  required,
  placeholder,
  value,
  onChange,
  error,
  ocid,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[10px] tracking-[0.35em] uppercase text-muted-foreground"
      >
        {label}
        {required && <span className="text-primary ml-1">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="bg-muted border text-foreground font-body text-sm py-3 px-4 rounded-sm outline-none transition-smooth placeholder:text-muted-foreground/50"
        style={{
          borderColor: error ? "rgba(255,26,26,0.6)" : "rgba(255,255,255,0.2)",
          background: "rgba(15,5,5,0.8)",
        }}
        onFocus={(e) => {
          (e.currentTarget as HTMLInputElement).style.boxShadow = RED_GLOW;
        }}
        onBlur={(e) => {
          (e.currentTarget as HTMLInputElement).style.boxShadow = "none";
        }}
        data-ocid={ocid}
      />
      {error && (
        <p
          className="font-mono text-[10px] text-primary tracking-wider mt-0.5"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function validateForm(form: ContactInput): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.phone.trim()) errors.phone = "Phone number is required.";
  if (!form.email.trim()) errors.email = "Email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email address.";
  if (!form.message.trim()) errors.message = "Message cannot be empty.";
  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState<ContactInput>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const { mutate, isPending, isError } = useSubmitContact();

  const headingRef = useScrollReveal<HTMLDivElement>({ direction: "up" });
  const taglineRef = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: 80,
  });
  const formRef = useScrollReveal<HTMLFormElement>({
    direction: "up",
    delay: 160,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name } = e.target;
    setForm((prev) => ({ ...prev, [name]: e.target.value }));
    if (fieldErrors[name as keyof ContactInput]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(e);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    mutate(form, {
      onSuccess: () => {
        setSubmitted(true);
        setForm(INITIAL_FORM);
      },
    });
  };

  return (
    <section
      id="contact"
      className="relative section-padding px-6 bg-card overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(139,0,0,0.13) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-12" />

        {/* Heading block */}
        <div className="mb-14">
          <div ref={headingRef}>
            <p className="font-mono text-xs tracking-[0.4em] uppercase text-primary mb-4">
              Partner With Us
            </p>
            <h2
              className="font-display uppercase tracking-tight text-foreground leading-none mb-2 heading-display"
              style={{ fontSize: "clamp(3rem, 9vw, 6rem)", fontWeight: 800 }}
            >
              Get In Touch
            </h2>
            <h3
              className="font-display uppercase tracking-tight text-foreground leading-none mb-6"
              style={{
                fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                fontWeight: 800,
              }}
            >
              Ready to{" "}
              <span className="text-primary text-glow-red">dominate</span>{" "}
              together?
            </h3>
          </div>
          <div ref={taglineRef}>
            <p className="font-display text-base md:text-lg text-silver font-semibold mb-1">
              We are not here to participate.
            </p>
            <p className="font-display text-base md:text-lg text-primary font-black uppercase mb-4">
              We are here to dominate.
            </p>
            <p className="font-body text-muted-foreground max-w-md">
              Partner with Bloody Unicorns. Fill out the form and we'll connect
              with you directly.
            </p>
          </div>
        </div>

        {/* Success state */}
        {submitted ? (
          <div
            className="p-10 border border-primary/60 rounded-sm text-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(20,8,8,0.85) 0%, rgba(10,10,10,1) 100%)",
              boxShadow: "0 0 8px 1px rgba(255,26,26,0.2)",
            }}
            data-ocid="contact-success"
          >
            <div
              className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center mx-auto mb-5"
              style={{ boxShadow: "0 0 8px 1px rgba(255,26,26,0.3)" }}
            >
              <svg
                className="w-7 h-7 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-black uppercase text-foreground mb-3">
              Message Sent!
            </h3>
            <p className="font-body text-silver mb-2">
              We'll be in touch. The domination begins.
            </p>
            <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-8">
              — Team Bloody Unicorns
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-8 py-3 border border-primary/60 text-primary font-mono text-xs tracking-widest uppercase transition-smooth hover:border-primary rounded-sm"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 8px 1px rgba(255,26,26,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
              data-ocid="contact-send-another"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-5 mx-auto"
            style={{ maxWidth: "640px" }}
            noValidate
            data-ocid="contact-form"
          >
            {/* Row 1: Name + Brand */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField
                id="contact-name"
                name="name"
                label="Name"
                required
                placeholder="Your full name"
                value={form.name}
                onChange={handleInputChange}
                error={fieldErrors.name}
                ocid="contact-name"
              />
              <FormField
                id="contact-brand"
                name="brandCompany"
                label="Brand / Company"
                placeholder="Your brand or company"
                value={form.brandCompany}
                onChange={handleInputChange}
                ocid="contact-brand"
              />
            </div>

            {/* Row 2: Phone + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField
                id="contact-phone"
                name="phone"
                label="Phone"
                type="tel"
                required
                placeholder="+91 00000 00000"
                value={form.phone}
                onChange={handleInputChange}
                error={fieldErrors.phone}
                ocid="contact-phone"
              />
              <FormField
                id="contact-email"
                name="email"
                label="Email"
                type="email"
                required
                placeholder="you@brand.com"
                value={form.email}
                onChange={handleInputChange}
                error={fieldErrors.email}
                ocid="contact-email"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="font-mono text-[10px] tracking-[0.35em] uppercase text-muted-foreground"
              >
                Message<span className="text-primary ml-1">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your brand and how you'd like to partner with us..."
                rows={5}
                className="text-foreground font-body text-sm py-3 px-4 rounded-sm outline-none transition-smooth placeholder:text-muted-foreground/50 resize-none"
                style={{
                  borderColor: fieldErrors.message
                    ? "rgba(255,26,26,0.6)"
                    : "rgba(255,255,255,0.2)",
                  border: `1px solid ${fieldErrors.message ? "rgba(255,26,26,0.6)" : "rgba(255,255,255,0.2)"}`,
                  background: "rgba(15,5,5,0.8)",
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLTextAreaElement).style.boxShadow =
                    RED_GLOW;
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLTextAreaElement).style.boxShadow =
                    "none";
                }}
                data-ocid="contact-message"
              />
              {fieldErrors.message && (
                <p
                  className="font-mono text-[10px] text-primary tracking-wider mt-0.5"
                  role="alert"
                >
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {/* Server error */}
            {isError && (
              <p
                className="font-mono text-xs text-primary tracking-widest text-center"
                role="alert"
              >
                Something went wrong. Please try again.
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isPending}
              className="relative w-full py-4 px-10 bg-primary text-primary-foreground font-display font-black text-lg tracking-[0.25em] uppercase rounded-sm overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (!isPending) {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.transform = "scale(1.08)";
                  el.style.boxShadow =
                    "0 0 30px 6px rgba(255,26,26,0.45), 0 0 60px 12px rgba(255,26,26,0.18)";
                }
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.transform = "scale(1)";
                el.style.boxShadow = "none";
              }}
              data-ocid="contact-submit"
            >
              <span className="relative z-10">
                {isPending ? "Sending..." : "Send Message"}
              </span>
              {/* Animated shine */}
              <div
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
                }}
              />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
