/** Shared by the quote popup and the contact page, so both ask the same questions. */

export const CONTACT_EMAIL = "discuss@craftandcode.in";
export const CONTACT_PHONE = { label: "+91-72249 01787", href: "tel:+917224901787" };

export const SERVICES = [
  "AI & Machine Learning Solutions",
  "Odoo 18 ERP Customization",
  "ERPNext Integration",
  "Custom Full-Stack Web App",
  "Cloud & DevOps Infrastructure",
  "Mobile App Development",
  "Other / Consulting",
];

export const BUDGET_RANGES = ["< $10,000", "$10k - $25k", "$25k - $50k", "$50k+"];

/** What a visitor fills in, in the contact page form and the quote popup */
export type Inquiry = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

/** The inquiry as plain text, ready for an email */
export function inquiryText(data: Inquiry) {
  return [
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    data.phone && `Phone: ${data.phone}`,
    data.company && `Company: ${data.company}`,
    `Service: ${data.service}`,
    data.budget && `Budget: ${data.budget}`,
  ]
    .filter(Boolean)
    .concat("", data.message)
    .join("\r\n");
}

/**
 * How an inquiry is sent. There is no mail server behind the site yet, so this opens the
 * visitor's own email app with the message written and addressed to us. To send from the site
 * instead (Resend, Formspree, an API route), change only this link and the two forms' `send`.
 */
export function inquiryMailto(data: Inquiry) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Project inquiry from ${data.fullName}`,
  )}&body=${encodeURIComponent(inquiryText(data))}`;
}
