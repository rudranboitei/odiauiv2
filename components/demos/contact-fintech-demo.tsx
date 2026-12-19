"use client";

import { ContactForm } from "@/registry/odiaui/blocks/contact-fintech/contact-form";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function ContactFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-[#f4f4f4] p-12">
        <div className="mx-auto max-w-[780px]">
          <ContactForm />
        </div>
      </div>
    </ScaledStagePreview>
  );
}
