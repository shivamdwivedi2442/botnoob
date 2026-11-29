import { Link } from 'react-router-dom';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { useSEO } from '../hooks/useSEO';

const Terms = () => {
  useSEO({
    title: 'Terms of Service',
    description:
      'The terms that govern your use of Botnoob, the AI bot hosting platform for Telegram and Discord.',
    keywords: 'Botnoob terms of service, bot hosting terms, Telegram bot platform',
    path: '/terms',
  });

  return (
    <LegalLayout title="Terms of Service" subtitle="Botnoob — AI bot hosting platform" updated="29 November 2026">
      <p className="text-zinc-300">
        These Terms of Service ("Terms") govern your access to and use of Botnoob, including the
        website at botnoob.new.tg and all related services ("Service"). By creating an account or
        using the Service, you agree to these Terms and to our{' '}
        <Link to="/privacy" className="text-cyan-400 underline">Privacy Policy</Link>.
      </p>

      <LegalSection title="1. Eligibility">
        <p>
          You must be at least 18 years old to use Botnoob. By using the Service, you represent and
          warrant that you are 18 or older and legally able to enter into a binding contract. Botnoob
          does not permit users under 18 and does not knowingly process their data.
        </p>
      </LegalSection>

      <LegalSection title="2. Your account">
        <p>
          You are responsible for the accuracy of your account information, for keeping your
          credentials and API keys secure, and for all activity under your account. You must notify us
          promptly if you suspect unauthorised access. We may suspend or terminate accounts that
          violate these Terms or pose a security risk.
        </p>
      </LegalSection>

      <LegalSection title="3. Acceptable use">
        <p>You may not use Botnoob to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>send spam, malware or phishing messages;</li>
          <li>facilitate fraud, harassment, illegal content or unlawful surveillance;</li>
          <li>violate the terms of Telegram, Discord, your AI provider or any applicable law;</li>
          <li>infringe intellectual property or privacy rights of others;</li>
          <li>attempt to access other users' data, secrets or infrastructure;</li>
          <li>circumvent rate limits, billing or security controls.</li>
        </ul>
        <p>
          You are responsible for the code, bot tokens, API keys and content you deploy, and for
          ensuring that your bots comply with the platform rules that apply to them.
        </p>
      </LegalSection>

      <LegalSection title="4. AI features and BYOK">
        <p>
          Botnoob lets you bring your own AI provider key (BYOK) and generate bot code using AI
          models. AI output may be inaccurate or incomplete. You must review and test generated code
          before deploying it. Your use of a third-party AI provider is governed by that provider's
          terms, and you are responsible for any fees you incur with them.
        </p>
      </LegalSection>

      <LegalSection title="5. Plans, billing and refunds">
        <p>
          Paid plans, prices and limits are shown on the Pricing page and may change with notice.
          Payments are processed by our payment partners. Coupons are validated at checkout. Unless
          required by law or expressly stated, payments are non-refundable. Refund requests are
          reviewed case by case through the support centre. You are responsible for any taxes
          applicable to your purchase.
        </p>
      </LegalSection>

      <LegalSection title="6. Intellectual property">
        <p>
          Botnoob and its licensors own the Service, including its software, design, trademarks and
          content, other than your code and data. You retain ownership of the code and content you
          upload. You grant Botnoob a limited licence to host, run, copy and process your code and data
          solely to provide the Service.
        </p>
      </LegalSection>

      <LegalSection title="7. Service availability">
        <p>
          We work to keep Botnoob available, but the Service is provided on an "as is" and "as
          available" basis without warranties of any kind. We are not liable for losses caused by
          downtime, third-party platform changes, AI provider failures, or events beyond our
          reasonable control.
        </p>
      </LegalSection>

      <LegalSection title="8. Suspension and termination">
        <p>
          We may suspend or terminate your access if you breach these Terms, if required by law, or to
          protect the Service or other users. If we intend to erase your personal data due to account
          inactivity (24 months), we will provide you at least 48 hours' notice at your registered
          email address.
        </p>
        <p className="mt-4">
          You may stop using the Service and delete your account at any time from Dashboard → Privacy
          &amp; Data. On termination, your right to use the Service ends, and we will handle your data
          as described in the Privacy Policy.
        </p>
      </LegalSection>

      <LegalSection title="9. Limitation of liability">
        <p>
          To the maximum extent permitted by law, Botnoob is not liable for indirect, incidental,
          special, consequential or punitive damages, or for loss of profits, data, goodwill or
          business opportunities. Our total liability for any claim relating to the Service will not
          exceed the amount you paid to Botnoob in the 3 months before the claim arose. Nothing in
          these Terms limits liability that cannot be limited under applicable law.
        </p>
      </LegalSection>

      <LegalSection title="10. Indemnity">
        <p>
          You agree to indemnify and hold harmless Botnoob, its directors, employees and partners from
          claims, losses and expenses arising from your use of the Service, your bots, your content, or
          your breach of these Terms or applicable law.
        </p>
      </LegalSection>

      <LegalSection title="11. Governing law and disputes">
        <p>
          These Terms are governed by the laws of India. Subject to applicable law, the courts in India
          have exclusive jurisdiction over disputes arising out of or relating to these Terms or the
          Service. Nothing in this section affects your rights under the DPDP Act, 2023 or the DPDP
          Rules, 2025.
        </p>
      </LegalSection>

      <LegalSection title="12. Changes">
        <p>
          We may update these Terms from time to time. We will post the updated version on this page
          with a new "Last updated" date. If a change is material, we will notify you before it takes
          effect. Continued use of the Service after the change means you accept the updated Terms.
        </p>
      </LegalSection>

      <LegalSection title="13. Grievance redressal">
        <p>
          If you have a grievance regarding the Service or our data practices, please contact our{' '}
          <strong className="text-zinc-200">Grievance Officer</strong>. We acknowledge grievances
          within 7 days and resolve them within 90 days, as per the DPDP Act, 2023 and DPDP Rules, 2025.
        </p>
        <div className="mt-4 text-sm text-zinc-300">
          <p><strong className="text-zinc-200">Email:</strong> [Support@botnoob.com]</p>
          <p><strong className="text-zinc-200">Address:</strong> [Uttar pradesh, India]</p>
        </div>
        <p className="mt-4">
          Full details and a request checklist are available on the{' '}
          <Link to="/grievance" className="text-cyan-400 underline">Grievance Redressal</Link> page.
        </p>
      </LegalSection>
    </LegalLayout>
  );
};

export default Terms;
