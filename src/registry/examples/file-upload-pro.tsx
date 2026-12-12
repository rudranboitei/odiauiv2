"use client";
import { FileUploadPro } from "@/components/ui/file-upload-pro";

export default function FileUploadProDemo() {
  return <FileUploadPro className="max-w-md" accept="image/*,.pdf" maxSize={5 * 1024 * 1024} />;
}
