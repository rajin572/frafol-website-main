import { staticPageMetadata } from "@/lib/seo/pages";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { sanitizeHtml } from "@/lib/sanitizeHtml";
import React from "react";

export const metadata = staticPageMetadata("cookiePolicy");

const CookiePolicy = async () => {
  const res = await fetchWithAuth(`/settings/cookiePolicy`, {});
  const data = await res.json();
  return (
    <Container>
      <div className=" py-10 text-gray-800 min-h-[100vh]">
        <SectionHeader title="Zásady používania cookies" />

        <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.data?.content) }}></div>
      </div>
    </Container>
  );
};

export default CookiePolicy;
