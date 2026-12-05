export const contactTopics = ["General question", "Partnership", "Press & media", "Early access"] as const;

export type ContactTopic = (typeof contactTopics)[number];

export type ContactMessage = {
  name: string;
  email: string;
  topic: ContactTopic;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactMessage, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared by the form (instant feedback) and the API route (the real check). */
export function validateContact(input: Partial<Record<keyof ContactMessage, unknown>>): {
  data?: ContactMessage;
  errors: ContactErrors;
} {
  const name = String(input.name ?? "").trim();
  const email = String(input.email ?? "").trim();
  const topic = String(input.topic ?? "").trim();
  const message = String(input.message ?? "").trim();
  const errors: ContactErrors = {};

  if (name.length < 2) errors.name = "Please tell us your name.";
  else if (name.length > 100) errors.name = "That name is a little long.";
  if (!EMAIL.test(email) || email.length > 200) errors.email = "Please enter a valid email address.";
  if (!contactTopics.includes(topic as ContactTopic)) errors.topic = "Please choose a topic.";
  if (message.length < 10) errors.message = "Please write at least a sentence or two.";
  else if (message.length > 3000) errors.message = "Please keep your message under 3,000 characters.";

  if (Object.keys(errors).length > 0) return { errors };
  return { data: { name, email, topic: topic as ContactTopic, message }, errors };
}
