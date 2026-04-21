import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports, M as MessageCircle, l as Mail, P as Phone, I as Instagram } from "./index-D_1rkMg6.js";
import { B as Badge } from "./badge-BCu_QEmP.js";
import { B as Button } from "./button-CX314qqZ.js";
import { I as Input } from "./input-Cpdo9Wjq.js";
import { L as Label } from "./label-Dtck8edG.js";
import { c as cn } from "./utils-2v2HxlWs.js";
import { m as motion } from "./proxy-X2UQQK53.js";
import "./index-BJlNBuhl.js";
import "./index-Bze1yzaL.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+91-98765-43210",
    sub: "Chat with us on WhatsApp",
    href: "https://wa.me/919876543210",
    cta: "Chat Now",
    ocid: "contact.whatsapp_button"
  },
  {
    icon: Mail,
    title: "Email",
    value: "support@rvvmhub.com",
    sub: "Send us an email",
    href: "mailto:support@rvvmhub.com",
    cta: "Send Email",
    ocid: "contact.email_button"
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91-98765-43210",
    sub: "Call us Mon–Sat 9am–6pm",
    href: "tel:+919876543210",
    cta: "Call Now",
    ocid: "contact.phone_button"
  }
];
const subjects = [
  "Order Issue",
  "Product Query",
  "Return Request",
  "General Inquiry",
  "Other"
];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay }
});
function ContactPage() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [submitted, setSubmitted] = reactExports.useState(false);
  function validate() {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email";
    if (!form.message.trim() || form.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  }
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: void 0 }));
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-body", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-foreground text-background py-16 md:py-24 text-center relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-10 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent blur-3xl" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-3xl mx-auto px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "mb-4 border-accent text-accent bg-accent/10 text-xs tracking-widest uppercase px-4 py-1",
            children: "Get In Touch"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.h1,
          {
            ...fadeUp(0.1),
            className: "text-4xl md:text-5xl font-bold mb-4",
            children: [
              "Contact ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "RVVM HUB" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { ...fadeUp(0.2), className: "text-background/70 text-lg", children: "We're here to help! Reach out through any channel below." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 grid sm:grid-cols-3 gap-6", children: contactMethods.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        ...fadeUp(i * 0.1),
        className: "bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-hover hover:border-accent/40 transition-smooth text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex w-14 h-14 rounded-full bg-accent/15 items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(m.icon, { className: "w-7 h-7 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground text-lg mb-1", children: m.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm mb-1", children: m.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-4", children: m.sub }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: m.href, target: "_blank", rel: "noopener noreferrer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              "data-ocid": m.ocid,
              className: "w-full border-accent/40 text-accent hover:bg-accent/10 transition-smooth",
              children: m.cta
            }
          ) })
        ]
      },
      m.title
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 grid md:grid-cols-5 gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(), className: "md:col-span-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-foreground mb-8", children: "Send a Message" }),
        submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            className: "bg-card rounded-2xl border border-border p-10 text-center shadow-card",
            "data-ocid": "contact.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-16 h-16 text-accent mx-auto mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-foreground mb-2", children: "Message Sent!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Thank you! We'll get back to you within 24 hours." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "mt-6 bg-accent hover:bg-accent/90 text-foreground font-semibold transition-smooth",
                  onClick: () => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: ""
                    });
                  },
                  children: "Send Another"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            noValidate: true,
            className: "space-y-5",
            "data-ocid": "contact.form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "contact-name",
                      className: "text-foreground font-semibold text-sm",
                      children: [
                        "Full Name ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "contact-name",
                      name: "name",
                      value: form.name,
                      onChange: handleChange,
                      placeholder: "Your name",
                      "data-ocid": "contact.name_input",
                      className: errors.name ? "border-destructive focus-visible:ring-destructive" : ""
                    }
                  ),
                  errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-destructive text-xs",
                      "data-ocid": "contact.name.field_error",
                      children: errors.name
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "contact-email",
                      className: "text-foreground font-semibold text-sm",
                      children: [
                        "Email ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "contact-email",
                      name: "email",
                      type: "email",
                      value: form.email,
                      onChange: handleChange,
                      placeholder: "you@email.com",
                      "data-ocid": "contact.email_input",
                      className: errors.email ? "border-destructive focus-visible:ring-destructive" : ""
                    }
                  ),
                  errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-destructive text-xs",
                      "data-ocid": "contact.email.field_error",
                      children: errors.email
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "contact-phone",
                      className: "text-foreground font-semibold text-sm",
                      children: "Phone (optional)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "contact-phone",
                      name: "phone",
                      type: "tel",
                      value: form.phone,
                      onChange: handleChange,
                      placeholder: "+91 XXXXX XXXXX",
                      "data-ocid": "contact.phone_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "contact-subject",
                      className: "text-foreground font-semibold text-sm",
                      children: "Subject"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      id: "contact-subject",
                      name: "subject",
                      value: form.subject,
                      onChange: handleChange,
                      "data-ocid": "contact.subject_select",
                      className: "w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a subject" }),
                        subjects.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    htmlFor: "contact-message",
                    className: "text-foreground font-semibold text-sm",
                    children: [
                      "Message ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "contact-message",
                    name: "message",
                    value: form.message,
                    onChange: handleChange,
                    placeholder: "Describe your query in detail...",
                    rows: 5,
                    "data-ocid": "contact.message_textarea",
                    className: errors.message ? "border-destructive focus-visible:ring-destructive" : ""
                  }
                ),
                errors.message && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-destructive text-xs",
                    "data-ocid": "contact.message.field_error",
                    children: errors.message
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  "data-ocid": "contact.submit_button",
                  className: "w-full bg-foreground hover:bg-foreground/90 text-background font-bold py-3 rounded-xl transition-smooth",
                  children: "Send Message"
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(0.15), className: "md:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground", children: "Additional Info" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-6 shadow-card space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground mb-1 text-sm", children: "Business Hours" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Monday – Saturday" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold text-sm", children: "9:00 AM – 6:00 PM" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground mb-1 text-sm", children: "Location" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "India (Pan-India Delivery)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground mb-1 text-sm", children: "Follow Us" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://instagram.com/rvvmhub",
                target: "_blank",
                rel: "noopener noreferrer",
                "data-ocid": "contact.instagram_link",
                className: "inline-flex items-center gap-2 text-accent hover:text-accent/80 font-semibold text-sm transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "w-4 h-4" }),
                  "@rvvmhub"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground mb-1 text-sm", children: "Response Time" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "We typically respond within 2–4 hours on WhatsApp." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-foreground rounded-2xl p-6 text-background", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-8 h-8 text-accent mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-bold text-lg mb-2", children: "WhatsApp Support" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-background/70 text-sm mb-4", children: "Fastest way to reach us — available all day, every day." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://wa.me/919876543210",
              target: "_blank",
              rel: "noopener noreferrer",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  "data-ocid": "contact.whatsapp_cta_button",
                  className: "w-full bg-accent hover:bg-accent/90 text-foreground font-bold transition-smooth",
                  children: "Open WhatsApp"
                }
              )
            }
          )
        ] })
      ] })
    ] }) })
  ] });
}
export {
  ContactPage as default
};
