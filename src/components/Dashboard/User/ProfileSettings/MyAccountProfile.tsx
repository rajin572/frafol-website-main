"use client";
import ChangePassword from "@/components/shared/ChangePassword";
import EditProfile from "@/components/shared/EditProfile";
import ReusableTabs from "@/components/ui/ReusableTabs";
import React from "react";
import DeleteAccountPage, { TDeleteAccountStatus } from "./DeleteAccountPage";
import { IProfile } from "@/types";

const MyAccountProfile = ({
  activeTab,
  myData,
  deleteStatus,
}: {
  activeTab: "profile" | "changePassword" | "deleteAccount";
  myData: IProfile;
  deleteStatus: TDeleteAccountStatus | null;
}) => {
  return (
    <div>
      <div className="mt-10">
        <ReusableTabs
          activeTab={activeTab}
          align="left"
          tabs={[
            {
              label: "Upraviť profil",
              value: "profile",
              content: <EditProfile myData={myData} />,
            },
            {
              label: "Zmeniť heslo",
              value: "changePassword",
              content: <ChangePassword />,
            },
            {
              label: "Odstrániť účet",
              value: "deleteAccount",
              content: <DeleteAccountPage deleteStatus={deleteStatus} />,
            },
          ]}
        />
      </div>
    </div>
  );
};

export default MyAccountProfile;
