import SiteLayout from "@/components/site-layout";
import Section from "@/components/section";

export default function Terms() {
  return (
    <SiteLayout>
      <Section
        eyebrow="Legal"
        title="Terms & Conditions"
        description="General terms for using this website."
      >
        <div className="prose prose-slate max-w-none" data-testid="text-terms-content">
          <div className="rounded-3xl border bg-card p-7 shadow-sm">
            <p>
              The information on this website is provided for general
              informational purposes only. Service availability, pricing, and
              staffing timelines may vary depending on your location and site
              requirements.
            </p>
            <p>
              By using this site, you agree not to misuse the content or attempt
              to disrupt site functionality.
            </p>
            <p>
              For any questions, contact us at
              <a href="mailto:balram2002v@gmail.com"> balram2002v@gmail.com</a>.
            </p>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
