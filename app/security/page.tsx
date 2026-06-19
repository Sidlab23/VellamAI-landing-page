import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Security — FlowWiseAI",
  description:
    "How FlowWiseAI protects your secrets, and how to report a security vulnerability.",
};

export default function SecurityPage() {
  return (
    <LegalPage
      title="Security Policy"
      updated="June 19, 2026"
      intro="Security is built into FlowWiseAI at every layer. This page summarizes how we protect your data and how to responsibly report a vulnerability."
    >
      <h2>1. Encryption at rest</h2>
      <p>
        Logins, API keys, and profiles live in an encrypted vault bound to your
        OS user and machine via DPAPI on Windows &mdash; the same mechanism
        Chrome and Edge use &mdash; with a Fernet (AES-128-CBC + HMAC) vault as
        the fallback on other systems. There is no master password to type each
        session.
      </p>

      <h2>2. Secrets stay out of the model</h2>
      <p>
        Decrypted secrets exist only in memory while a request runs and are never
        written to disk. The model only sees placeholders such as{" "}
        <strong>amazon_password</strong>; the browser substitutes the real value
        at typing time and redacts it from the model&rsquo;s history.
      </p>

      <h2>3. Scoped, write-only credentials</h2>
      <p>
        Every credential is domain-scoped and offered only on its matching site,
        which is the recommended defense against prompt-injection exfiltration. A
        write-only API exposes only <strong>has_password</strong> /{" "}
        <strong>has_value</strong> flags, never the secret itself.
      </p>

      <h2>4. Keys and network</h2>
      <p>
        Provider API keys are resolved from the vault server-side and proxied
        over HTTPS. The backend binds to localhost (127.0.0.1) and is not exposed
        to the network. With a local model via Ollama, your site passwords never
        leave the machine.
      </p>

      <h2>5. Human-in-the-loop</h2>
      <p>
        Purchases, logins, form submissions, and one-time-code entry pause for
        your explicit confirmation. Codes are never guessed, and missing logins
        are requested mid-run and saved encrypted &mdash; accounts are never
        invented.
      </p>

      <h2>6. Reporting a vulnerability</h2>
      <p>
        We welcome reports from security researchers. Please email{" "}
        <a href="mailto:security@flowwiseai.com">security@flowwiseai.com</a> with
        steps to reproduce and the affected version. We ask that you:
      </p>
      <ul>
        <li>Give us a reasonable opportunity to fix the issue before public disclosure.</li>
        <li>
          Avoid privacy violations, data destruction, and service degradation
          while testing.
        </li>
        <li>Only test against your own installation and accounts.</li>
      </ul>
      <p>
        We aim to acknowledge reports within 3 business days and to keep you
        updated as we investigate. Acting in good faith under these guidelines,
        you will not face legal action from us.
      </p>

      <h2>7. Scope</h2>
      <p>
        In scope: the FlowWiseAI desktop application and this website.
        Out of scope: vulnerabilities in third-party model providers or in the
        external websites the agent visits, which should be reported to those
        parties directly.
      </p>
    </LegalPage>
  );
}
