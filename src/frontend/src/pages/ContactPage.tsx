import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+91-98765-43210",
    sub: "Chat with us on WhatsApp",
    href: "https://wa.me/919876543210",
    cta: "Chat Now",
    ocid: "contact.whatsapp_button",
  },
  {
    icon: Mail,
    title: "Email",
    value: "support@rvvmhub.com",
    sub: "Send us an email",
    href: "mailto:support@rvvmhub.com",
    cta: "Send Email",
    ocid: "contact.email_button",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91-98765-43210",
    sub: "Call us Mon–Sat 9am–6pm",
    href: "tel:+919876543210",
    cta: "Call Now",
    ocid: "contact.phone_button",
  },
];

const subjects = [
  "Order Issue",
  "Product Query",
  "Return Request",
  "General Inquiry",
  "Other",
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email";
    if (!form.message.trim() || form.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <div className="font-body">
      {/* Header */}
      <section className="bg-foreground text-background py-16 md:py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4">
          <motion.div {...fadeUp()}>
            <Badge
              variant="outline"
              className="mb-4 border-accent text-accent bg-accent/10 text-xs tracking-widest uppercase px-4 py-1"
            >
              Get In Touch
            </Badge>
          </motion.div>
          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Contact <span className="text-accent">RVVM HUB</span>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="text-background/70 text-lg">
            We're here to help! Reach out through any channel below.
          </motion.p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="bg-muted/40 py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 grid sm:grid-cols-3 gap-6">
          {contactMethods.map((m, i) => (
            <motion.div
              key={m.title}
              {...fadeUp(i * 0.1)}
              className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-hover hover:border-accent/40 transition-smooth text-center"
            >
              <div className="inline-flex w-14 h-14 rounded-full bg-accent/15 items-center justify-center mb-4">
                <m.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-1">
                {m.title}
              </h3>
              <p className="font-semibold text-foreground text-sm mb-1">
                {m.value}
              </p>
              <p className="text-muted-foreground text-xs mb-4">{m.sub}</p>
              <a href={m.href} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  size="sm"
                  data-ocid={m.ocid}
                  className="w-full border-accent/40 text-accent hover:bg-accent/10 transition-smooth"
                >
                  {m.cta}
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-background py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div {...fadeUp()} className="md:col-span-3">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
              Send a Message
            </h2>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card rounded-2xl border border-border p-10 text-center shadow-card"
                data-ocid="contact.success_state"
              >
                <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground">
                  Thank you! We'll get back to you within 24 hours.
                </p>
                <Button
                  className="mt-6 bg-accent hover:bg-accent/90 text-foreground font-semibold transition-smooth"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                  }}
                >
                  Send Another
                </Button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
                data-ocid="contact.form"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="contact-name"
                      className="text-foreground font-semibold text-sm"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      data-ocid="contact.name_input"
                      className={
                        errors.name
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }
                    />
                    {errors.name && (
                      <p
                        className="text-destructive text-xs"
                        data-ocid="contact.name.field_error"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="contact-email"
                      className="text-foreground font-semibold text-sm"
                    >
                      Email <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      data-ocid="contact.email_input"
                      className={
                        errors.email
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }
                    />
                    {errors.email && (
                      <p
                        className="text-destructive text-xs"
                        data-ocid="contact.email.field_error"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="contact-phone"
                      className="text-foreground font-semibold text-sm"
                    >
                      Phone (optional)
                    </Label>
                    <Input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      data-ocid="contact.phone_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="contact-subject"
                      className="text-foreground font-semibold text-sm"
                    >
                      Subject
                    </Label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      data-ocid="contact.subject_select"
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-foreground"
                    >
                      <option value="">Select a subject</option>
                      {subjects.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-message"
                    className="text-foreground font-semibold text-sm"
                  >
                    Message <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your query in detail..."
                    rows={5}
                    data-ocid="contact.message_textarea"
                    className={
                      errors.message
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                  {errors.message && (
                    <p
                      className="text-destructive text-xs"
                      data-ocid="contact.message.field_error"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  data-ocid="contact.submit_button"
                  className="w-full bg-foreground hover:bg-foreground/90 text-background font-bold py-3 rounded-xl transition-smooth"
                >
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>

          {/* Additional Info */}
          <motion.div {...fadeUp(0.15)} className="md:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-foreground">
              Additional Info
            </h2>

            <div className="bg-card rounded-2xl border border-border p-6 shadow-card space-y-5">
              <div>
                <h4 className="font-semibold text-foreground mb-1 text-sm">
                  Business Hours
                </h4>
                <p className="text-muted-foreground text-sm">
                  Monday – Saturday
                </p>
                <p className="text-foreground font-semibold text-sm">
                  9:00 AM – 6:00 PM
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <h4 className="font-semibold text-foreground mb-1 text-sm">
                  Location
                </h4>
                <p className="text-muted-foreground text-sm">
                  India (Pan-India Delivery)
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <h4 className="font-semibold text-foreground mb-1 text-sm">
                  Follow Us
                </h4>
                <a
                  href="https://instagram.com/rvvmhub"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.instagram_link"
                  className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-semibold text-sm transition-smooth"
                >
                  <Instagram className="w-4 h-4" />
                  @rvvmhub
                </a>
              </div>
              <div className="border-t border-border pt-4">
                <h4 className="font-semibold text-foreground mb-1 text-sm">
                  Response Time
                </h4>
                <p className="text-muted-foreground text-sm">
                  We typically respond within 2–4 hours on WhatsApp.
                </p>
              </div>
            </div>

            <div className="bg-foreground rounded-2xl p-6 text-background">
              <MessageCircle className="w-8 h-8 text-accent mb-3" />
              <h4 className="font-bold text-lg mb-2">WhatsApp Support</h4>
              <p className="text-background/70 text-sm mb-4">
                Fastest way to reach us — available all day, every day.
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  data-ocid="contact.whatsapp_cta_button"
                  className="w-full bg-accent hover:bg-accent/90 text-foreground font-bold transition-smooth"
                >
                  Open WhatsApp
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
