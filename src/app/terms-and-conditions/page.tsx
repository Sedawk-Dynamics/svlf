import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description:
    "The terms that apply when you use the SVL Finance website and our loan and insurance facilitation services, including eligibility and your responsibilities.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage
      path="/terms-and-conditions"
      title="Terms and Conditions"
      intro="Welcome to SVL Finance. By accessing and using our website and services, you agree to the following terms and conditions."
      sections={[
        {
          title: "Services",
          intro:
            "SVL Finance provides financial services through partner banks and NBFCs. We do not directly lend money but act as a facilitator between customers and financial institutions.",
        },
        {
          title: "Eligibility",
          intro: "By using our services, you confirm that:",
          items: ["You are at least 18 years old", "The information provided by you is accurate and complete"],
        },
        {
          title: "User responsibilities",
          intro: "You agree:",
          items: [
            "To provide correct and complete information",
            "Not to misuse our website or services",
            "Not to submit false or misleading documents",
          ],
        },
        {
          title: "Approval of applications",
          items: [
            "Approval is subject to the policies of partner banks and NBFCs",
            "SVL Finance does not guarantee approval",
            "Rates, amounts and terms depend on eligibility",
          ],
        },
        {
          title: "Third-party links",
          intro:
            "Our website may contain links to third-party platforms. We are not responsible for their content, policies or services.",
        },
        {
          title: "Limitation of liability",
          intro: "SVL Finance shall not be held responsible for:",
          items: [
            "Rejection of applications",
            "Delays caused by partner institutions",
            "Any financial loss arising from third-party services",
          ],
        },
        {
          title: "Intellectual property",
          intro:
            "All website content including text, design and branding belongs to SVL Finance and cannot be copied without permission.",
        },
        {
          title: "Changes to these terms",
          intro:
            "We reserve the right to update these terms at any time. Continued use of the website means acceptance of updated terms.",
        },
      ]}
    />
  );
}
