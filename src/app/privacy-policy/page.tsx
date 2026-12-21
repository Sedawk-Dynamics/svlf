import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How SVL Finance collects, uses, shares and protects the personal information you give us when you use our website and our loan and insurance services.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      path="/privacy-policy"
      title="Privacy Policy"
      intro="SVL Finance (Shri Vaibhav Laxmi Corporation Pvt. Ltd.) is committed to protecting your privacy and handling your personal information in a safe and responsible manner."
      sections={[
        {
          title: "Information we collect",
          intro: "We may collect the following information from you:",
          items: [
            "Full name",
            "Phone number",
            "Email address",
            "Address details",
            "Financial information needed to process your request",
            "Any documents submitted through forms",
          ],
        },
        {
          title: "How we use your information",
          intro: "We use your information to:",
          items: [
            "Process financial service requests",
            "Provide customer support",
            "Improve our services",
            "Communicate important updates",
            "Connect you with banks, NBFCs or financial partners",
          ],
        },
        {
          title: "Data sharing",
          intro: "We do not sell your personal data to third parties. We may share your information with:",
          items: [
            "Partner banks and NBFCs",
            "Service providers involved in processing your request",
            "Legal authorities, if required by law",
          ],
        },
        {
          title: "Data security",
          intro:
            "We take appropriate security measures to protect your data from unauthorised access, misuse or disclosure.",
        },
        {
          title: "Cookies",
          intro: "Our website may use cookies to enhance user experience and improve website performance.",
        },
        {
          title: "Your consent",
          intro:
            "By using our website, you consent to the collection and use of your information as described in this policy.",
        },
        {
          title: "Changes to this policy",
          intro: "We may update this Privacy Policy from time to time. Changes will be posted on this page.",
        },
      ]}
    />
  );
}
