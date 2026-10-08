import { CopyButton } from "./CopyButton";

const phoneNumber = "010-2879-1029";

export function PhoneCopyButton() {
  return (
    <div className="contact-phone flex min-h-12 items-center justify-between gap-4 border-b border-accent-fg/25 py-2">
      <a href="tel:01028791029" className="select-text text-sm font-medium transition-colors hover:text-accent-fg focus-visible:text-accent-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-fg sm:text-base">
        {phoneNumber}
      </a>
      <CopyButton value={phoneNumber} label="전화번호" />
    </div>
  );
}
