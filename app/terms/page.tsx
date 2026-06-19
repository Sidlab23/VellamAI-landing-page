import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service — FlowWiseAI",
  description:
    "The terms that govern your use of the FlowWiseAI desktop agent and website.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="June 19, 2026"
      intro="These Terms govern your use of the FlowWiseAI desktop application and website. By downloading, installing, or using FlowWiseAI, you agree to them."
    >
      <h2>1. The service</h2>
      <p>
        FlowWiseAI is an autonomous agent that drives a real web browser on your
        behalf to navigate, click, type, and extract data in pursuit of goals you
        provide in plain English. It can run on local or cloud language models.
      </p>

      <h2>2. License</h2>
      <p>
        We grant you a personal, non-exclusive, non-transferable license to
        install and use FlowWiseAI on devices you control. You may not resell,
        sublicense, or redistribute the software, or reverse engineer it except
        to the extent that restriction is prohibited by applicable law.
      </p>

      <h2>3. Acceptable use</h2>
      <p>You agree not to use FlowWiseAI to:</p>
      <ul>
        <li>Break any applicable law or regulation.</li>
        <li>
          Violate the terms of service, rate limits, or technical protections of
          the websites the agent visits.
        </li>
        <li>
          Commit fraud, send spam, harvest personal data unlawfully, or bypass
          security or authentication for abusive purposes.
        </li>
        <li>Infringe the intellectual property or privacy rights of others.</li>
      </ul>

      <h2>4. Your responsibilities</h2>
      <p>
        You direct the agent and are responsible for the goals you assign and the
        actions it takes on your behalf. FlowWiseAI pauses for your explicit
        approval before sensitive steps such as purchases, logins, form
        submissions, and one-time-code entry &mdash; review those prompts
        carefully, because confirming authorizes the action. You are responsible
        for the credentials you save and for keeping your device secure.
      </p>

      <h2>5. Third-party services</h2>
      <p>
        FlowWiseAI interacts with third-party model providers (such as Ollama,
        Grok by xAI, and OpenAI) and with the websites you direct it to. Your use
        of those services is subject to their respective terms, and we are not
        responsible for third-party content or conduct.
      </p>

      <h2>6. Disclaimer of warranties</h2>
      <p>
        FlowWiseAI is provided <strong>&ldquo;as is&rdquo;</strong> without
        warranties of any kind. An autonomous agent can misinterpret a goal or a
        page and take incorrect actions; we do not warrant that results will be
        accurate, complete, or uninterrupted. You use the agent at your own risk.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, FlowWiseAI and its contributors
        will not be liable for any indirect, incidental, special, or
        consequential damages, or for any loss arising from actions taken by the
        agent. Our total liability will not exceed the amount you paid for the
        software in the twelve months before the claim.
      </p>

      <h2>8. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless FlowWiseAI from claims arising
        out of your use of the software, including any actions the agent performs
        at your direction.
      </p>

      <h2>9. Termination</h2>
      <p>
        You may stop using FlowWiseAI at any time by uninstalling it. We may
        suspend or terminate the license if you materially breach these Terms.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These Terms are governed by the laws of the jurisdiction in which
        FlowWiseAI is operated, without regard to conflict-of-law principles.
      </p>

      <h2>11. Changes</h2>
      <p>
        We may revise these Terms; continued use after changes take effect
        constitutes acceptance. The &ldquo;Last updated&rdquo; date above
        reflects the current version.
      </p>

      <h2>12. Contact</h2>
      <p>
        Questions about these Terms? Email{" "}
        <a href="mailto:legal@flowwiseai.com">legal@flowwiseai.com</a>.
      </p>
    </LegalPage>
  );
}
