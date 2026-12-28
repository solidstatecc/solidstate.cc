import { downloadKitZip } from "@/lib/kit-download"

export async function GET(req: Request) {
  return downloadKitZip(req, "fable-ready")
}
