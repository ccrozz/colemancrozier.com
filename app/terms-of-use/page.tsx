import type { Metadata } from "next";
import { LegalDocument, LegalSection } from "@/components/LegalDocument";
import { SITE_CONTACT } from "@/lib/site-social";

export const metadata: Metadata = {
  title: "Terms of Use | Coleman Crozier",
  description: "Terms of Use for colemancrozier.com.",
};

export default function TermsOfUsePage() {
  return (
    <LegalDocument title="Terms of Use" effectiveDate="December 3, 2026">
      <LegalSection title="1. Acceptance of Terms">
        <p>
          By using colemancrozier.com (the &quot;Site&quot;), you agree to these Terms of Use and all
          applicable laws. If you do not agree, do not use the Site.
        </p>
      </LegalSection>

      <LegalSection title="2. About the Site">
        <p>
          This Site is a personal portfolio and information site for Coleman Crozier. Content may
          include biography, project showcases, photography, music playlists, and links to related
          businesses or platforms.
        </p>
      </LegalSection>

      <LegalSection title="3. No Professional Advice">
        <p>
          Information on this Site is for general informational purposes only. It does not constitute
          legal, tax, accounting, financial, ecological, or other professional advice. Do not rely on
          Site content as a substitute for advice from a qualified professional.
        </p>
      </LegalSection>

      <LegalSection title="4. Intellectual Property">
        <p>
          Unless otherwise noted, text, photography, design, and other materials on this Site are
          owned by Coleman Crozier or used with permission. You may not copy, distribute, modify, or
          reuse Site content for commercial purposes without prior written consent.
        </p>
      </LegalSection>

      <LegalSection title="5. Third-Party Links and Embeds">
        <p>
          The Site may link to or embed third-party services (including SoundCloud, project sites, and
          social platforms). I am not responsible for the content, policies, or practices of those
          third parties. Your use of third-party services is governed by their terms.
        </p>
      </LegalSection>

      <LegalSection title="6. User Responsibilities">
        <p>
          You agree not to misuse the Site, attempt unauthorized access, interfere with its
          operation, or use it for unlawful, misleading, or fraudulent purposes.
        </p>
      </LegalSection>

      <LegalSection title="7. Disclaimer of Warranties">
        <p>
          The Site is provided &quot;as is&quot; and &quot;as available&quot; without warranties of
          any kind, express or implied, including merchantability, fitness for a particular purpose,
          and non-infringement.
        </p>
      </LegalSection>

      <LegalSection title="8. Limitation of Liability">
        <p>
          To the maximum extent permitted by law, Coleman Crozier is not liable for indirect,
          incidental, special, consequential, or punitive damages arising from your use of the Site
          or reliance on its content.
        </p>
      </LegalSection>

      <LegalSection title="9. Changes to Terms">
        <p>
          I may update these Terms at any time. Continued use of the Site after changes means you
          accept the revised Terms. The effective date above will change when these Terms are
          revised.
        </p>
      </LegalSection>

      <LegalSection title="10. Contact">
        <p>
          Questions about these Terms:{" "}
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
