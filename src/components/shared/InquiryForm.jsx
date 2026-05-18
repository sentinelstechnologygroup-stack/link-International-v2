import React, { useState } from "react";
import { Button } from "@/components/ui/button";

export default function InquiryForm({
  fields,
  consentText,
  submitLabel = "Submit",
  formName = "inquiry",
  formAction,
}) {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formAction) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(formAction, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="formName" value={formName} />
      <input type="hidden" name="_subject" value="New LITC Contact Inquiry" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {fields.map((field) => (
          <div
            key={field.name}
            className={field.fullWidth ? "md:col-span-2" : ""}
          >
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-foreground mb-2"
            >
              {field.label}
              {field.required && <span className="text-destructive"> *</span>}
            </label>

            {field.type === "textarea" ? (
              <textarea
                id={field.name}
                name={field.name}
                required={field.required}
                placeholder={field.placeholder}
                rows={4}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            ) : field.type === "select" ? (
              <select
                id={field.name}
                name={field.name}
                required={field.required}
                defaultValue=""
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="" disabled>
                  Select...
                </option>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={field.name}
                name={field.name}
                type={field.type || "text"}
                required={field.required}
                placeholder={field.placeholder}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            )}
          </div>
        ))}
      </div>

      {consentText && (
        <label className="flex items-start gap-3 text-xs text-muted-foreground leading-relaxed">
          <input
            type="checkbox"
            name="consent"
            value="Accepted"
            required
            className="mt-1 h-4 w-4 rounded border-input"
          />
          <span>{consentText}</span>
        </label>
      )}

      <Button type="submit" className="w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : submitLabel}
      </Button>

      {status === "success" && (
        <p className="text-sm text-green-600">
          Thank you. Your inquiry has been submitted.
        </p>
      )}

      {status === "error" && (
        <p className="text-sm text-red-600">
          The form could not be sent. Please email Info@LinkInternational.us directly.
        </p>
      )}
    </form>
  );
}