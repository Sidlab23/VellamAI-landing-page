import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — FlowWiseAI",
  description:
    "How FlowWiseAI handles your data: local-first, encrypted on your own device, and never uploaded to our servers.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="June 19, 2026"
      intro="FlowWiseAI is a local-first desktop application. It was built so that your goals, browsing activity, and credentials stay on your own machine. This policy explains what is processed locally, what leaves your device when you choose a cloud model, and what our website collects."
    >
      <h2>1. Information processed on your device</h2>
      <p>
        The FlowWiseAI desktop app stores the following <strong>locally</strong>,
        and does not transmit it to us:
      </p>
      <ul>
        <li>The goals and instructions you type in plain English.</li>
        <li>Task history, agent reasoning logs, and extracted results.</li>
        <li>
          Website logins, API keys, and profiles you save, held in an encrypted
          vault (see <a href="/security">Security</a>).
        </li>
        <li>Browser session data and your model/provider configuration.</li>
      </ul>

      <h2>2. Information sent to model providers</h2>
      <p>
        FlowWiseAI can run on a local model via Ollama, or on a cloud model such
        as Grok (xAI) or OpenAI. When you select a <strong>cloud</strong> model,
        the content of your prompts and the relevant page context required to
        complete the task are transmitted to that provider for inference. When
        you use a <strong>local</strong> model, that content never leaves your
        machine. Provider processing is governed by the provider&rsquo;s own
        privacy policy.
      </p>

      <h2>3. Information our website collects</h2>
      <p>
        Our marketing website may collect standard server logs (IP address, user
        agent, pages requested) and aggregate, anonymized analytics to understand
        traffic and improve the site. We do not require an account to download or
        run the application.
      </p>

      <h2>4. How information is used</h2>
      <ul>
        <li>To operate the agent locally and carry out the tasks you request.</li>
        <li>To keep your saved secrets encrypted and available only to you.</li>
        <li>To maintain, secure, and improve the website and the product.</li>
      </ul>

      <h2>5. Storage and encryption</h2>
      <p>
        Credentials and API keys are encrypted at rest using your operating
        system&rsquo;s native protection (DPAPI on Windows), or a Fernet
        (AES-128-CBC + HMAC) vault on other platforms. Decrypted secrets exist
        only in memory while a task runs and are never written to disk in
        plaintext or uploaded to a server.
      </p>

      <h2>6. Sharing and selling</h2>
      <p>
        We do not sell your personal information. Because the desktop app keeps
        your data on your device, there is nothing for us to share. Any data sent
        to a cloud model provider is shared only with that provider, only when
        you choose to use it.
      </p>

      <h2>7. Your choices and rights</h2>
      <p>
        You remain in control of your data: you can delete task history and saved
        credentials from within the app, and uninstalling removes the local
        vault. Depending on where you live, you may have rights under the GDPR,
        UK GDPR, or CCPA to access, correct, or delete personal data we hold;
        contact us to exercise them.
      </p>

      <h2>8. Children</h2>
      <p>
        FlowWiseAI is not directed to children under 16, and we do not knowingly
        collect their personal information.
      </p>

      <h2>9. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. Material changes will be
        reflected by the &ldquo;Last updated&rdquo; date above.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about privacy? Email{" "}
        <a href="mailto:privacy@flowwiseai.com">privacy@flowwiseai.com</a>.
      </p>
    </LegalPage>
  );
}
