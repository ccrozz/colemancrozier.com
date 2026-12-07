import type { Metadata } from "next";
import { LegalDocument, LegalSection } from "@/components/LegalDocument";
import { SITE_CONTACT } from "@/lib/site-social";

export const metadata: Metadata = {
  title: "Privacy Policy | Coleman Crozier",
  description: "Privacy Policy for colemancrozier.com.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument title="Privacy Policy" effectiveDate="December 3, 2026">
      <LegalSection title="1. Overview">
        <p>
          This Privacy Policy explains how Coleman Crozier (&quot;I,&quot; &quot;me,&quot; or &quot;my&quot;)
          handles information when you visit colemancrozier.com (the &quot;Site&quot;).
        </p>
      </LegalSection>

      <LegalSection title="2. Information I Collect">
        <p>I may collect:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Information you send me directly, such as your name, email address, phone number, and
            message content when you contact me.
          </li>
          <li>
            Basic technical and usage data, such as browser type, device information, pages viewed,
            and approximate location derived from IP address, through hosting and analytics tools.
          </li>
          <li>
            Interaction data related to embedded third-party media (for example SoundCloud players)
            when you choose to play or open that content.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. How I Use Information">
        <p>I use information to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Respond to inquiries and communicate with you.</li>
          <li>Operate, maintain, and improve the Site.</li>
          <li>Understand how the Site is used through aggregated analytics.</li>
          <li>Protect the Site and comply with legal obligations.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Analytics and Third Parties">
        <p>
          The Site may use Vercel Analytics or similar providers to measure traffic and performance.
          Embedded services such as SoundCloud may collect data under their own privacy policies when
          you interact with those embeds. I do not sell your personal information.
        </p>
      </LegalSection>

      <LegalSection title="5. Information Sharing">
        <p>
          I may share information with service providers who help host, operate, or analyze the Site,
          and with legal authorities when required by law. I do not share mobile information with
          third parties or affiliates for marketing or promotional purposes.
        </p>
      </LegalSection>

      <LegalSection title="6. Data Security">
        <p>
          I use commercially reasonable safeguards to protect information. No method of transmission
          or storage is fully secure, and you provide information at your own risk.
        </p>
      </LegalSection>

      <LegalSection title="7. Your Choices">
        <p>
          You may request access, updates, or deletion of personal information by emailing{" "}
          <a
            href={`mailto:${SITE_CONTACT.emails[0]}`}
            className="font-medium text-[var(--color-deep-sea)] underline underline-offset-2"
          >
            {SITE_CONTACT.emails[0]}
          </a>
          , subject to legal and operational limits.
        </p>
      </LegalSection>

      <LegalSection title="8. Updates">
        <p>
          I may update this Privacy Policy from time to time. Continued use of the Site after an
          update means you accept the revised policy. The effective date above will change when this
          policy is revised.
        </p>
      </LegalSection>

      <LegalSection title="9. Contact">
        <p>
          Questions about this Privacy Policy:{" "}
          <a
            href={`mailto:${SITE_CONTACT.emails[0]}`}
            className="font-medium text-[var(--color-deep-sea)] underline underline-offset-2"
          >
            {SITE_CONTACT.emails[0]}
          </a>
          .
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
