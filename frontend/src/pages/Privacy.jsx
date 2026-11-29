import { Link } from 'react-router-dom';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { useSEO } from '../hooks/useSEO';

const Privacy = () => {
  useSEO({
    title: 'Privacy Policy',
    description:
      'How Botnoob collects, uses, stores and protects personal data under the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025.',
    keywords: 'Botnoob privacy policy, DPDP Act 2023, DPDP Rules 2025, data protection India',
    path: '/privacy',
  });

  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="Botnoob — AI bot hosting platform"
      updated="29 November 2026"
    >
      <p className="text-zinc-300">
        This Privacy Policy explains how Botnoob ("Botnoob", "we", "us") processes personal data in
        accordance with the Digital Personal Data Protection Act, 2023 ("DPDP Act") and the Digital
        Personal Data Protection Rules, 2025 ("DPDP Rules"). It applies to every visitor and user of
        botnoob.new.tg and related services, whether you are in India or another country.
      </p>

      <LegalSection title="1. Who we are">
        <p>
          Botnoob is the Data Fiduciary for the personal data described in this Policy. Botnoob is
          operated by <strong className="text-zinc-200">Botnoob</strong>, with its
          registered office at <strong className="text-zinc-200">Uttar pradesh, India</strong>.
          For privacy requests, contact our Grievance Officer listed in section 12 and on the{' '}
          <Link to="/grievance" className="text-cyan-400 underline">Grievance Redressal</Link> page.
        </p>
      </LegalSection>

      <LegalSection title="2. Scope">
        <p>
          We process digital personal data of individuals ("Data Principals") who visit or use
          Botnoob. Our servers and service providers may be located outside India; the DPDP Act
          applies to the processing of personal data in India regardless of where the data is stored.
          This Policy does not apply to data processed by bots that you deploy on third-party
          platforms (for example Telegram or Discord) under your own responsibility.
        </p>
      </LegalSection>

      <LegalSection title="3. Data we collect and why">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-zinc-800 rounded-xl overflow-hidden">
            <thead className="bg-zinc-900 text-zinc-300">
              <tr>
                <th className="px-3 py-2 font-bold">Data</th>
                <th className="px-3 py-2 font-bold">Purpose</th>
                <th className="px-3 py-2 font-bold">When collected</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              <tr>
                <td className="px-3 py-2">Email address</td>
                <td className="px-3 py-2">Create and verify your account, sign you in, send service and security emails</td>
                <td className="px-3 py-2">Signup and login</td>
              </tr>
              <tr>
                <td className="px-3 py-2">Password (Argon2id hash only)</td>
                <td className="px-3 py-2">Authenticate you and protect your account</td>
                <td className="px-3 py-2">Signup and password reset</td>
              </tr>
              <tr>
                <td className="px-3 py-2">Google or GitHub profile (name, email, avatar) if you choose OAuth</td>
                <td className="px-3 py-2">Sign you in using your chosen identity provider</td>
                <td className="px-3 py-2">OAuth sign-in</td>
              </tr>
              <tr>
                <td className="px-3 py-2">Bot name, platform, configuration, code, logs</td>
                <td className="px-3 py-2">Host, run, monitor and troubleshoot the bots you create</td>
                <td className="px-3 py-2">When you create or run a bot</td>
              </tr>
              <tr>
                <td className="px-3 py-2">Bot tokens, environment variables and BYOK AI keys (encrypted)</td>
                <td className="px-3 py-2">Deploy your bots and call your chosen AI provider using your own key</td>
                <td className="px-3 py-2">Only if you add them</td>
              </tr>
              <tr>
                <td className="px-3 py-2">Support tickets and messages</td>
                <td className="px-3 py-2">Respond to your requests and resolve disputes</td>
                <td className="px-3 py-2">Only if you contact support</td>
              </tr>
              <tr>
                <td className="px-3 py-2">UPI ID, order, invoice and payment records</td>
                <td className="px-3 py-2">Process payments, refunds, accounting and tax obligations</td>
                <td className="px-3 py-2">Only if you buy a paid plan</td>
              </tr>
              <tr>
                <td className="px-3 py-2">IP address, request metadata and security logs</td>
                <td className="px-3 py-2">Security, fraud prevention, rate limiting and incident investigation</td>
                <td className="px-3 py-2">Automatically when you use the service</td>
              </tr>
              <tr>
                <td className="px-3 py-2">Consent records (version, text, IP, timestamp)</td>
                <td className="px-3 py-2">Demonstrate that we obtained valid consent and honour withdrawals</td>
                <td className="px-3 py-2">When you accept this Policy</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We do not use advertising, cross-site tracking or behavioural profiling cookies. We use only
          strictly necessary first-party cookies for authentication and CSRF protection. If we ever add
          analytics or advertising cookies, we will ask for fresh, affirmative opt-in consent first.
        </p>
      </LegalSection>

      <LegalSection title="4. Consent and lawful basis">
        <p>
          We process personal data on the basis of your clear, affirmative and specific consent, which
          you give by ticking the unticked consent box at signup after reading this Policy. We do not
          rely on pre-ticked boxes or implied consent. You may withdraw consent at any time from{' '}
          <strong className="text-zinc-200">Dashboard → Privacy &amp; Data</strong> or by writing to
          the Grievance Officer. Withdrawal stops future processing but does not affect processing
          already carried out, and it does not override data we must retain by law.
        </p>
        <p>
          We also process limited data where necessary to comply with legal obligations (for example
          tax and accounting records) or to respond to lawful requests from public authorities.
        </p>
      </LegalSection>

      <LegalSection title="5. Sharing and service providers">
        <p>
          We share personal data only with processors and partners that help us operate Botnoob, under
          contractual confidentiality and security obligations:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Supabase — database, authentication and storage.</li>
          <li>Amazon Web Services (AWS) — application hosting.</li>
          <li>Google or GitHub — only if you choose OAuth sign-in.</li>
          <li>Your selected AI provider (Gemini, OpenAI or Anthropic) — only when you run a generation using your own key.</li>
          <li>SwiftUPI and Razorpay — payment processing and reconciliation.</li>
        </ul>
        <p>
          We do not sell personal data. We may disclose data if required by law, a court order or a
          lawful request from the Data Protection Board of India, or to protect the rights and safety
          of Botnoob, our users or the public.
        </p>
      </LegalSection>

      <LegalSection title="6. International transfers">
        <p>
          Some of our service providers process data outside India. Where data is transferred outside
          India, we take contractual and organisational steps to ensure a comparable level of
          protection, and we do not transfer data to countries restricted by the Central Government
          under the DPDP Act.
        </p>
      </LegalSection>

      <LegalSection title="7. Retention and deletion">
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong className="text-zinc-200">Account and bot data:</strong> retained while your
            account is active and deleted within 30 days of a verified deletion request, unless a
            legal retention obligation applies.
          </li>
          <li>
            <strong className="text-zinc-200">Payment and tax records:</strong> retained for the period
            required by Indian tax and accounting law, with your account identifiers removed where
            possible.
          </li>
          <li>
            <strong className="text-zinc-200">Security and access logs:</strong> retained for at least
            1 year (365 days) for security, fraud prevention and audit purposes.
          </li>
          <li>
            <strong className="text-zinc-200">Inactive accounts:</strong> if you do not sign in for 24
            consecutive months, we may erase your personal data after giving you at least 48 hours'
            advance notice at your registered email address.
          </li>
          <li>
            <strong className="text-zinc-200">Consent records:</strong> retained for as long as needed
            to demonstrate compliance and to honour withdrawals.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="8. Security safeguards">
        <p>
          We use technical and organisational safeguards, including AES-256-GCM encryption for bot
          tokens, environment variables and BYOK keys; Argon2id password hashing; HTTP-only, SameSite
          cookies; JWT access and refresh rotation; row-level security in our database; rate limiting;
          access controls; and audit logging. We retain access and security logs for at least 1 year.
          No method of transmission or storage is completely secure, but we work to protect your data
          and to limit access to those who need it.
        </p>
      </LegalSection>

      <LegalSection title="9. Your rights as a Data Principal">
        <p>Subject to applicable law, you have the right to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong className="text-zinc-200">Access</strong> a summary of the personal data we hold
            about you and how we process it.
          </li>
          <li>
            <strong className="text-zinc-200">Correct</strong> inaccurate or incomplete personal data.
          </li>
          <li>
            <strong className="text-zinc-200">Erase</strong> your personal data where the purpose has
            been served or consent is withdrawn, subject to legal retention requirements.
          </li>
          <li>
            <strong className="text-zinc-200">Withdraw consent</strong> at any time.
          </li>
          <li>
            <strong className="text-zinc-200">Appoint a nominee</strong> to exercise your rights in
            the event of death or incapacity.
          </li>
          <li>
            <strong className="text-zinc-200">Grievance redressal</strong> within 90 days.
          </li>
        </ul>
        <p>
          You can exercise access and erasure directly from{' '}
          <strong className="text-zinc-200">Dashboard → Privacy &amp; Data</strong>. You can also email
          the Grievance Officer. We may verify your identity before acting on a request. We acknowledge
          requests within 7 days and resolve them within 90 days.
        </p>
      </LegalSection>

      <LegalSection title="10. Children">
        <p>
          Botnoob is strictly for users aged 18 and older. We do not knowingly collect or process the
          personal data of children. We do not carry out behavioural tracking, profiling or targeted
          advertising directed at children. If you are under 18, do not register or use Botnoob. If we
          learn that we have collected data of a person under 18, we will delete it promptly.
        </p>
      </LegalSection>

      <LegalSection title="11. Personal data breaches">
        <p>
          If a personal data breach occurs, we will notify affected Data Principals immediately in
          plain language, describing the nature of the breach, the likely consequences and the steps we
          are taking. We will also submit a detailed report to the Data Protection Board of India
          within 72 hours of becoming aware of the breach, and we will cooperate with the Board.
        </p>
      </LegalSection>

      <LegalSection title="12. Grievance Officer and contact">
        <p>
          <strong className="text-zinc-200">Grievance Officer / Data Protection Officer:</strong>{' '}
          [Grievance Officer Name]
          <br />
          <strong className="text-zinc-200">Email:</strong> [Support@botnoob.com]
          <br />
          <strong className="text-zinc-200">Phone:</strong> [+91-XXXXXXXXXX]
          <br />
          <strong className="text-zinc-200">Address:</strong> [Uttar pradesh, India]
          <br />
          <strong className="text-zinc-200">Hours:</strong> Monday to Friday, 10:00–18:00 IST
        </p>
        <p>
          We acknowledge grievances within 7 days and resolve them within 90 days. If you are not
          satisfied, you may escalate to the Data Protection Board of India after 90 days or on
          rejection of your grievance, as permitted by the DPDP Act and DPDP Rules.
        </p>
        <p>
          Full details and a request checklist are available on the{' '}
          <Link to="/grievance" className="text-cyan-400 underline">Grievance Redressal</Link> page.
        </p>
      </LegalSection>

      <LegalSection title="13. Changes to this Policy">
        <p>
          We may update this Policy to reflect changes in law or our services. We will post the updated
          version on this page with a new "Last updated" date. If a change materially affects how we
          process your data, we will notify you and, where required, obtain fresh consent before the
          change takes effect.
        </p>
      </LegalSection>

      <LegalSection title="14. Governing law">
        <p>
          This Policy is governed by the laws of India. Any dispute is subject to the jurisdiction of
          the competent courts in India, without prejudice to your rights under the DPDP Act and DPDP
          Rules.
        </p>
      </LegalSection>
    </LegalLayout>
  );
};

export default Privacy;
