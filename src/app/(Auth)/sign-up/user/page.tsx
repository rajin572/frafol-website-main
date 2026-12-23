import AuthSectionTemplate from "@/components/ui/AuthSectionTemplet";
import { AllImages } from "../../../../../public/assets/AllImages";
import SignUpUser from "@/components/Auth/SignUpUser";



export const metadata = {
  title: "Registrácia klienta | Frafol",
};

const page = () => {
  return (
    <div>
      <AuthSectionTemplate imageScr={AllImages.signupuser} showLogo={false}>
        <SignUpUser />
      </AuthSectionTemplate>
    </div>
  );
};

export default page;
