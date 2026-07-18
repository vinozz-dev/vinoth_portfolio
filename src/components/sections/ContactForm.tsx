import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle, XCircle } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    // Replace with actual EmailJS credentials
    const serviceId = "YOUR_SERVICE_ID";
    const templateId = "YOUR_TEMPLATE_ID";
    const publicKey = "YOUR_PUBLIC_KEY";

    emailjs
      .sendForm(serviceId, templateId, e.currentTarget, {
        publicKey,
      })
      .then(
        () => setStatus("success"),
        () => setStatus("error")
      );
  };

  return (
    <div className="glass-panel mt-10 p-6 md:p-10 w-full max-w-xl mx-auto">
      <h3 className="text-xl font-serif mb-6 text-foreground">Send a message</h3>
      
      {status === "success" ? (
        <div className="flex flex-col items-center justify-center py-10 space-y-4 text-center">
          <CheckCircle className="w-12 h-12 text-emerald-400" />
          <div>
            <h4 className="text-lg font-medium text-foreground">Message sent</h4>
            <p className="text-sm text-muted-foreground mt-1">I'll get back to you soon.</p>
          </div>
          <button onClick={() => setStatus("idle")} className="mt-4 text-sm text-primary hover:underline">
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Name</label>
            <input
              required
              id="name"
              name="user_name"
              type="text"
              className="w-full rounded-md border border-border bg-background/50 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Email</label>
            <input
              required
              id="email"
              name="user_email"
              type="email"
              className="w-full rounded-md border border-border bg-background/50 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Message</label>
            <textarea
              required
              id="message"
              name="message"
              rows={4}
              className="w-full rounded-md border border-border bg-background/50 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
              placeholder="Tell me about your idea..."
            />
          </div>
          
          {status === "error" && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <XCircle className="w-4 h-4" /> Failed to send message. Please try again.
            </div>
          )}

          <button
            disabled={status === "sending"}
            type="submit"
            className="group flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
            <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </form>
      )}
    </div>
  );
}
