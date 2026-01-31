import SiteLayout from "@/components/site-layout";
import Section from "@/components/section";

export default function PrivacyPolicy() {
  return (
    <SiteLayout>
      <Section
        eyebrow="Legal"
        title="Privacy Policy"
        description="This page explains how we handle information submitted through the website."
      >
        <div className="prose prose-slate max-w-none" data-testid="text-privacy-content">
          <div className="rounded-3xl border bg-card p-7 shadow-sm">
            <p>
              We respect your privacy. When you submit the contact form, we may
              collect your name, phone number, email address, and message to
              respond to your inquiry.
            </p>
            <p>
              In this prototype, form submissions are not stored in a database.
              For a production website, we recommend secure storage, access
              controls, and retention policies.
            </p>
            <p>
              If you have any questions about this policy, please contact us at
              <a href="mailto:balram2002v@gmail.com"> balram2002v@gmail.com</a>.
            </p>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
