import { Github, Linkedin, Mail } from "lucide-react";
import { PageIntro } from "@/components/common";
import { ContactForm } from "@/components/contact-form";
import { profile } from "@/lib/content";
import { contactEmail } from "@/lib/site";
export const metadata = {
  title: "Contact",
  description:
    "Contact Shweta Gore about engineering opportunities, technical projects and collaboration.",
};
export default function Contact() {
  const email = contactEmail();
  return (
    <div className="page-pad">
      <PageIntro
        eyebrow="Get in touch"
        title="Let’s connect"
        description="For engineering opportunities, project conversations and technical collaborations."
      />
      <div className="contact-layout">
        <div className="contact-links">
          <a className="panel" href={profile.linkedin}>
            <Linkedin size={20} />
            <span>
              <strong>LinkedIn</strong>
              <small>Connect with Shweta</small>
            </span>
          </a>
          <a className="panel" href={profile.github}>
            <Github size={20} />
            <span>
              <strong>GitHub</strong>
              <small>@shwetagore16</small>
            </span>
          </a>
          {email && (
            <a className="panel" href={"mailto:" + email}>
              <Mail size={20} />
              <span>
                <strong>Email</strong>
                <small>{email}</small>
              </span>
            </a>
          )}
        </div>
        <ContactForm email={email} />
      </div>
    </div>
  );
}
