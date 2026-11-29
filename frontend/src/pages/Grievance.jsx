import { Link } from 'react-router-dom';
import { Mail, Clock, ShieldCheck, UserCheck } from 'lucide-react';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { useSEO } from '../hooks/useSEO';

const Grievance = () => {
  useSEO({
    title: 'Grievance Redressal',
    description:
      'How to exercise your data rights and raise a grievance with Botnoob under the DPDP Act, 2023 and DPDP Rules, 2025.',
    keywords: 'Botnoob grievance officer, DPDP data rights, 90 day grievance redressal',
    path: '/grievance',
  });

  const officerEmail = 'support@botnoob.com';
  const mailto = `mailto:${officerEmail}?subject=${encodeURIComponent(
    'DPDP Data Principal Request'
  )}&body=${encodeURIComponent(
    'Registered email:\nRight requested (access / correction / erasure / withdraw consent / nominee / other):\nDetails of request:\n'
  )}`;

  return (
    <LegalLayout
      title="Grievance Redressal & Data Protection"
      subtitle="Your rights under the DPDP Act, 2023 and DPDP Rules, 2025"
      updated="29 November 2026"
    >
      <p className="text-zinc-300">
        Botnoob is committed to resolving your data protection requests and grievances promptly. This
        page explains your rights, how to contact our Grievance Officer, and the timelines we follow.
      </p>

      <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">
        <h2 className="text-lg font-bold text-zinc-100 mb-3">Grievance Officer / Data Protection Officer</h2>
        <div className="space-y-1 text-sm text-zinc-300">
          <p><strong className="text-zinc-200">Name:</strong> [Botnoob support]</p>
          <p><strong className="text-zinc-200">Email:</strong> {officerEmail}</p>
          <p><strong className="text-zinc-200">Phone:</strong> [+91-XXXXXXXXXX]</p>
          <p><strong className="text-zinc-200">Address:</strong> [uttar pradesh, India]</p>
          <p><strong className="text-zinc-200">Hours:</strong> Monday to Friday, 10:00–18:00 IST</p>
        </div>
        <a
          href={mailto}
          className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-obsidian text-xs font-bold transition-colors"
        >
          <Mail size={14} /> Email the Grievance Officer
        </a>
      </div>

      <LegalSection title="1. Your rights">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-zinc-200">Access:</strong> obtain a summary of the personal data we hold about you.</li>
          <li><strong className="text-zinc-200">Correction:</strong> correct inaccurate or incomplete data.</li>
          <li><strong className="text-zinc-200">Erasure:</strong> delete your data where the purpose is served or consent is withdrawn, subject to legal retention.</li>
          <li><strong className="text-zinc-200">Withdrawal of consent:</strong> stop future processing at any time.</li>
          <li><strong className="text-zinc-200">Nomination:</strong> appoint a nominee to exercise your rights in the event of death or incapacity.</li>
          <li><strong className="text-zinc-200">Grievance redressal:</strong> raise a complaint about how we handle your data.</li>
        </ul>
        <p>
          You can exercise access, export and erasure directly from{' '}
          <strong className="text-zinc-200">Dashboard → Privacy &amp; Data</strong>. For nomination or
          any other request, email the Grievance Officer.
        </p>
      </LegalSection>

      <LegalSection title="2. How to submit a request">
        <p>Email the Grievance Officer with the following details:</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Your registered email address.</li>
          <li>The right you want to exercise (access, correction, erasure, withdrawal of consent, nomination or other).</li>
          <li>A clear description of your request and any supporting information.</li>
          <li>How you would like us to respond.</li>
        </ol>
        <p>
          We may ask you to verify your identity before acting on a request, to prevent unauthorised
          access to your data.
        </p>
      </LegalSection>

      <LegalSection title="3. Timelines">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <Clock size={16} className="text-cyan-400 mb-2" />
            <p className="text-xs font-bold text-zinc-200">Acknowledge</p>
            <p className="text-xs text-zinc-500">Within 7 days of receiving your request.</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <ShieldCheck size={16} className="text-cyan-400 mb-2" />
            <p className="text-xs font-bold text-zinc-200">Resolve</p>
            <p className="text-xs text-zinc-500">Within 90 days, as required by the DPDP Rules.</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <UserCheck size={16} className="text-cyan-400 mb-2" />
            <p className="text-xs font-bold text-zinc-200">Erasure</p>
            <p className="text-xs text-zinc-500">Within 30 days of a verified request, subject to law.</p>
          </div>
        </div>
      </LegalSection>

      <LegalSection title="4. Nominee">
        <p>
          You may appoint a nominee to exercise your rights in the event of your death or incapacity.
          Email the Grievance Officer with the nominee's full name, contact details and relationship to
          you. We will record the nomination against your account and may verify it before acting.
        </p>
      </LegalSection>

      <LegalSection title="5. Withdrawal of consent">
        <p>
          You may withdraw consent at any time from{' '}
          <strong className="text-zinc-200">Dashboard → Privacy &amp; Data</strong> or by emailing the
          Grievance Officer. We will stop future processing for the withdrawn purposes. Because
          Botnoob cannot operate an account without this consent, we recommend deleting your account
          after withdrawal. Withdrawal does not affect processing already carried out or data we must
          retain by law.
        </p>
      </LegalSection>

      <LegalSection title="6. 48-hour pre-deletion notice">
        <p>
          If your account is inactive for 24 consecutive months, we may erase your personal data. Before
          doing so, we will send a notice to your registered email address at least 48 hours in advance
          so you can sign in and keep your account active. We will also give you at least 48 hours'
          notice before erasing data where required by the DPDP Rules, unless a shorter period is
          permitted by law.
        </p>
      </LegalSection>

      <LegalSection title="7. Personal data breaches">
        <p>
          If a personal data breach affects you, we will notify you immediately in plain language and
          report the breach to the Data Protection Board of India within 72 hours of becoming aware of
          it. Our notice will describe the nature of the breach, the likely consequences and the steps
          you can take to protect yourself.
        </p>
      </LegalSection>

      <LegalSection title="8. Escalation">
        <p>
          If you are not satisfied with our response, or if we do not resolve your grievance within 90
          days, you may complain to the{' '}
          <strong className="text-zinc-200">Data Protection Board of India</strong> in the manner
          prescribed under the DPDP Act, 2023 and DPDP Rules, 2025.
        </p>
      </LegalSection>

      <LegalSection title="9. Related policies">
        <p>
          Read our <Link to="/privacy" className="text-cyan-400 underline">Privacy Policy</Link> and{' '}
          <Link to="/terms" className="text-cyan-400 underline">Terms of Service</Link> for more
          information about how Botnoob processes personal data.
        </p>
      </LegalSection>
    </LegalLayout>
  );
};

export default Grievance;
