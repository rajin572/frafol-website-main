import React from "react";
import { AllImages } from "../../../../../../public/assets/AllImages";
import AuthSectionTemplate from "@/components/ui/AuthSectionTemplet";
import LegalInvoiceDetails from "@/components/Auth/LegalInvoiceDetails";

export interface ITown {
  _id: string,
  name: string,
  isDeleted: boolean,
  createdAt: string,
  updatedAt: string,
}

const page = () => {
  return (
    <div>
      <AuthSectionTemplate imageScr={AllImages.chooseRole} showLogo={false}>
        <LegalInvoiceDetails />
      </AuthSectionTemplate>
    </div>
  );
};

export default page;
