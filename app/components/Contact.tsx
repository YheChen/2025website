"use client";
import { useForm, ValidationError } from "@formspree/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import TorontoStamp from "./TorontoStamp";
import { siteConfig } from "@/lib/site";

export default function Contact() {
  const [state, submit, reset] = useForm("xgvaqqzk");
  const [offline, setOffline] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const composing = useRef(false);
  useEffect(() => {
    if (state.succeeded) confirmation.current?.focus();
    else if (composing.current) document.getElementById("name")?.focus();
    composing.current = false;
  }, [state.succeeded]);
  return (
    <section tabIndex={-1} id="contact" className="chapter">
      <h2>Contact</h2>
      <div className="contact-grid">
        <div>
          <a className="address" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <div className="links">
            <a href={siteConfig.github}>
              GitHub <ArrowUpRight />
            </a>
            <a href={siteConfig.linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
          </div>
          <div className="contact-location">
            <TorontoStamp />
            <div>
              <p>Toronto, Ontario, Canada</p>
              <p>Discord @chen7</p>
            </div>
          </div>
        </div>
        <span role="status" className="sr-only">
          {state.submitting
            ? "Sending message"
            : state.succeeded
              ? "Message sent"
              : ""}
        </span>
        {state.succeeded ? (
          <div>
            <h3 ref={confirmation} tabIndex={-1}>
              Message sent.
            </h3>
            <p>Thanks for getting in touch.</p>
            <button
              className="action-link"
              onClick={() => {
                composing.current = true;
                reset();
              }}
            >
              Send another message <ArrowRight />
            </button>
          </div>
        ) : (
          <form
            method="post"
            action="https://formspree.io/f/xgvaqqzk"
            aria-label="Send a message"
            onSubmit={async (event) => {
              setOffline(false);
              try {
                await submit(event);
              } catch {
                reset();
                setOffline(true);
              }
            }}
          >
            {(["name", "email", "message"] as const).map((field) => {
              const invalid = !!state.errors?.getFieldErrors(field).length;
              const props = {
                id: field,
                name: field,
                required: true,
                "aria-invalid": invalid,
                "aria-describedby": invalid ? field + "-error" : undefined,
              };
              return (
                <div
                  key={field}
                  className={field === "message" ? "wide" : undefined}
                >
                  <label htmlFor={field}>
                    {
                      { name: "Name", email: "Email", message: "Message" }[
                        field
                      ]
                    }
                  </label>
                  {field === "message" ? (
                    <textarea rows={4} {...props} />
                  ) : (
                    <input
                      type={field === "email" ? "email" : "text"}
                      autoComplete={field}
                      {...props}
                    />
                  )}
                  <ValidationError
                    id={field + "-error"}
                    errors={state.errors}
                    field={field}
                  />
                </div>
              );
            })}
            {(offline || state.errors) && (
              <p className="wide" role="alert">
                Your message couldn’t be sent. Please try again or email me
                directly.
              </p>
            )}
            <button
              disabled={state.submitting}
              className="button wide"
              type="submit"
            >
              {state.submitting ? "Sending…" : "Send message"}
              <ArrowRight />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
