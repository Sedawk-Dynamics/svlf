/**
 * Website forms are delivered by Web3Forms (https://web3forms.com) straight from the browser.
 * Submissions go to the email address the access key was created for.
 * The key is public by design: Web3Forms expects it in the page.
 */
export const WEB3FORMS_ACCESS_KEY = "07de24dc-21a7-49f1-a8c4-210f431ac3d5";

/** Resume PDF attachments are a paid Web3Forms feature. Set to true once the plan includes them. */
export const RESUME_UPLOADS = false;

/** Sends one submission. Throws if Web3Forms doesn't confirm it, so the form can offer another way. */
export async function submitToWeb3Forms(fields: Record<string, string | File>) {
  const data = new FormData();
  data.append("access_key", WEB3FORMS_ACCESS_KEY);
  for (const [key, value] of Object.entries(fields)) {
    if (value instanceof File) data.append(key, value, value.name);
    else data.append(key, value);
  }

  // No Content-Type header: the browser sets the multipart boundary itself.
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: data,
  });
  const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
  if (!res.ok || !json?.success) throw new Error(json?.message ?? `Web3Forms responded ${res.status}`);
}
