import clsx from "clsx";

const REPO_URL = "https://github.com/lucadani7/TrustMeBroNoBugs";

/**
 * The one honest component in this project.
 * It ignores decay and client mode on purpose: the joke is never on the visitor.
 */
export function SatireNotice({ className }: { className?: string }) {
  return (
    <p className={clsx("text-sm text-muted", className)}>
      <strong className="font-medium text-ink">This is satire, not a real product.</strong> The
      company, customers and numbers are all made up, and nothing you type is sent anywhere.{" "}
      <a
        href={REPO_URL}
        target="_blank"
        rel="noreferrer"
        className="whitespace-nowrap text-accent underline underline-offset-4"
      >
        See the code on GitHub
      </a>
    </p>
  );
}
