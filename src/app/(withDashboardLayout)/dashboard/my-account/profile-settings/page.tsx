import MyAccountProfile from "@/components/Dashboard/User/ProfileSettings/MyAccountProfile";
import TagTypes from "@/helpers/config/TagTypes";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { IProfile } from "@/types";

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await searchParams;
  const tab =
    (params?.tab as "profile" | "changePassword" | "deleteAccount") ||
    "profile";

  const res = await fetchWithAuth("/users/my-profile", {
    next: {
      tags: [TagTypes.profile],
    },
  });

  const data = await res.json();
  const myData: IProfile = data?.data;

  const deleteStatus = {
    deleteRequestStatus: myData?.deleteRequestStatus ?? "none",
    deleteRequestReason: myData?.deleteRequestReason,
    deleteRequestedAt: myData?.deleteRequestedAt,
  };

  return (
    <MyAccountProfile
      activeTab={tab}
      myData={myData}
      deleteStatus={deleteStatus}
    />
  );
};

export default page;
