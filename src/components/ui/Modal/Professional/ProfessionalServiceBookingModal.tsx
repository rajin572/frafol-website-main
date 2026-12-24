"use client";

import { Checkbox, Form, Modal } from "antd";
import { useEffect, useState } from "react";
import type { Dayjs } from "dayjs";
import ReusableForm from "../../Form/ReuseForm";
import ReuseInput from "../../Form/ReuseInput";
import ReuseButton from "../../Button/ReuseButton";
import ReuseDatePicker from "../../Form/ReuseDatePicker";
import ReuseTimePicker from "../../Form/ReuseTimePicker";
import { ICreateEventOrder, IPackage, IProfessionalUser, IProfile } from "@/types";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { createEventOrder } from "@/services/EventOrderService/EventOrderServiceApi";
import { companyInputStructure, userInputStructure } from "./ProfessionalBookingModal";
import Image from "next/image";
import { IoCalendarOutline } from "react-icons/io5";
import { LuClock } from "react-icons/lu";
import { BsCurrencyEuro } from "react-icons/bs";
import { AllImages } from "../../../../../public/assets/AllImages";
import { getMediaUrl } from "@/utils/mediaUrl";
import { formatDuration, formatWeeks } from "@/utils/durationLabels";
// import Link from "next/link";



interface ProfessionalServiceBookingModalProps {
  isModalVisible: boolean;
  handleCancel: () => void;
  packageData: IPackage;
  myData: IProfile;
  professionalUser: IProfessionalUser;
}

const ProfessionalServiceBookingModal: React.FC<
  ProfessionalServiceBookingModalProps
> = ({ isModalVisible, handleCancel, packageData, myData, professionalUser }) => {
  console.log("User Data:", myData);
  const [form] = Form.useForm();
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
  const [type, setType] = useState<"user" | "company">("user");

  useEffect(() => {
    form.setFieldsValue({
      name: myData?.name,
      email: myData?.email,
      sureName: myData?.sureName,
      companyName: myData?.companyName,
      streetAddress: myData?.address,
      town: myData?.town,
      zipCode: myData?.zipCode,
      country: myData?.country,
      ico: myData?.ico,
      dic: myData?.dic,
      ic_dph: myData?.ic_dph,
    });
  }, [form, myData]);

  const onSubmit = async (values: ICreateEventOrder) => {
    const data = {
      orderType: "direct",
      packageId: packageData?._id,
      location: values?.location,
      time: values?.time,
      date: values?.date,

      isRegisterAsCompany: type === "company" ? true : false,
      name: values?.name,
      // sureName: values.sureName,
      streetAddress: values?.streetAddress,
      town: values?.town,
      zipCode: values?.zipCode,
      country: values?.country,

      companyName: values?.companyName,

      ICO: values?.ico,
      DIC: values?.dic,
      IC_DPH: values?.ic_dph || "",
    };
    const res = await tryCatchWrapper(
      createEventOrder,
      { body: data },
      {
        toastLoadingMessage: "Odosiela sa nezáväzný dopyt...",
        toastSuccessMessage: "Nezáväzný dopyt bol úspešne odoslaný!",
        toastErrorMessage: "Niečo sa pokazilo! Skúste to prosím znova.",
      }
    );

    if (res?.success) {
      form.resetFields();
      handleCancel();
    }
  };

  return (
    <Modal
      open={isModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      className="lg:!w-[900px]"
    >
      <div className="p-5 text-base-color  max-h-[90vh] overflow-y-auto">

        <h1 className="text-lg sm:text-xl lg:text-2xl font-bold mb-5">
          Rezervovať
        </h1>

        <div className="relative">
          <Image
            width={1000}
            sizes="(min-width: 1024px) 800px, 100vw"
            height={1000}
            src={
              packageData?.thumbnailImage
                ? getMediaUrl(packageData?.thumbnailImage)
                : AllImages?.dummyCover
            }
            alt="workspace"
            className="w-full h-40 sm:h-60 lg:h-72 xl:h-80 object-cover rounded-lg "
          />
          <div className="flex items-center justify-start gap-2 absolute top-3 w-full px-2">
            {packageData?.vatAmount > 0 ? (
              <span className="text-sm sm:text-sm bg-secondary-color text-primary-color py-0.5 px-1.5 rounded-full ">
                Vrátane DPH: {packageData?.vatAmount}%
              </span>
            ) : (
              <span></span>
            )}
          </div>
          <div className="px-1  mt-3">
            <span className="text-sm sm:text-sm bg-secondary-color text-primary-color py-0.5 px-1.5 rounded-full capitalize">
              {packageData?.category === "photography"
                ? "Fotenie"
                : packageData?.category === "videography"
                  ? "Natáčanie"
                  : packageData?.category === "both"
                    ? "Fotenie a natáčanie"
                    : packageData?.category}
            </span>
            <p className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold mt-3">
              {packageData?.title}
            </p>
            <p className="text-sm sm:text-sm lg:text-base mt-1.5">
              {packageData?.description}
            </p>
            <div className="flex flex-col gap-1 mt-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <BsCurrencyEuro className="text-secondary-color text-sm sm:text-base lg:text-lg" />
                  <p className="text-sm sm:text-sm lg:text-base font-semibold">
                    Cena:
                  </p>
                </div>
                <p className="text-sm sm:text-sm lg:text-base">{packageData?.mainPrice?.toFixed(2)}€</p>
              </div>
              {/* Service fee included */}
              <p className="text-xs sm:text-sm text-base-color/60 pl-6 -mt-0.5">
                Vrátane servisného poplatku
              </p>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <LuClock className="text-secondary-color text-sm sm:text-base lg:text-lg" />
                  <p className="text-sm sm:text-sm lg:text-base font-semibold">
                    Trvanie:
                  </p>
                </div>
                <p className="text-sm sm:text-sm lg:text-base">{formatDuration(packageData?.duration)}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <IoCalendarOutline className="text-secondary-color text-sm sm:text-base lg:text-lg" />
                  <p className="text-sm sm:text-sm lg:text-base font-semibold">
                    Dodacia lehota:
                  </p>
                </div>
                <p className="text-sm sm:text-sm lg:text-base">
                  {formatWeeks(packageData?.deliveryTime / 7)}
                </p>
              </div>
            </div>

          </div>
        </div>



        <div className="border border-base-color/20 mt-5 p-3 rounded-lg">
          <p className="text-sm sm:text-base lg:text-lg xl:text-xl font-semibold mb-5">
            Informácie o fotení/natáčaní
          </p>

          <ReusableForm
            form={form}
            handleFinish={onSubmit}
            onValuesChange={(changedValues) => {
              if (changedValues?.date) {
                setSelectedDate(changedValues?.date);
                form.setFieldsValue({ time: null }); // Reset time when date changes
              }
            }}
          >
            <ReuseInput
              name="location"
              label="Miesto"
              placeholder="Miesto fotenia/natáčania"
              rules={[{ required: true, message: "Zadajte miesto" }]}
              labelClassName="!font-semibold"
            />

            <ReuseDatePicker
              name="date"
              label="Dátum"
              labelClassName="!font-semibold"
              rules={[{ required: true, message: "Vyberte dátum" }]}
              placeholder="Dátum fotenia/natáčania"
              unAllowedDate={professionalUser?.unAvailability}
              format="MM-DD-YYYY"
            />

            <ReuseTimePicker
              name="time"
              date={selectedDate ? selectedDate.toISOString() : null}
              label="Čas začiatku"
              labelClassName="!font-semibold"
              rules={[{ required: true, message: "Vyberte čas" }]}
              placeholder="Vyberte čas"
              disabled={!selectedDate}
            />


            <div className="my-5">
              <Checkbox
                className="!text-lg !font-semibold"
                onChange={(e) => {
                  if (e.target.checked) {
                    setType("company");
                  } else {
                    setType("user");
                  }
                }}
              >
                Rezervovať ako firma
              </Checkbox>
            </div>
            {type !== "company"
              ? userInputStructure?.map((input) => (
                <ReuseInput
                  // Key includes `type` so toggling user/company remounts fresh inputs;
                  // reused nodes keep stale labels when the page is machine-translated.
                  key={`${type}-${input.name}`}
                  name={input.name}
                  Typolevel={5}
                  inputType={input.inputType}
                  type={input.type}
                  label={input.label}
                  placeholder={input.placeholder}
                  labelClassName={input.labelClassName}
                  inputClassName="!py-2.5"
                  rules={input.rules}
                  disabled={input.disabled}
                />
              ))
              : companyInputStructure?.map((input) => (
                <ReuseInput
                  key={`${type}-${input.name}`}
                  name={input.name}
                  Typolevel={5}
                  inputType={input.inputType}
                  type={input.type}
                  label={input.label}
                  placeholder={input.placeholder}
                  labelClassName={input.labelClassName}
                  inputClassName="!py-2.5"
                  rules={input.rules}
                  disabled={input.disabled}
                />
              ))}
            {/* <Form.Item
              name="acceptTerms"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject(
                        new Error("Zaškrtnite pole a potvrďte, že ste sa oboznámili s obchodnými podmienkami.")
                      ),
                },
              ]}
            >
              <Checkbox
              // onChange={(e) => handleCheckboxChange(e, "acceptTerms")}
              >
                <div>
                  <p className="text-sm">
                    Agree to <Link href="/terms-of-service" target="_blank" className="text-secondary-color! underline">
                      Terms of Service Conceptural
                    </Link>{" "}
                    and{" "}
                    <Link href="/terms-of-service-marketplace" target="_blank" className="text-secondary-color! underline">
                      Všeobecné obchodné podmienky Online trh.
                    </Link>
                  </p>

                </div>
              </Checkbox>
            </Form.Item>
            <Form.Item
              name="výslovneSúhlasím"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject(
                        new Error("Should accept with this conditions")
                      ),
                },
              ]}
            >
              <Checkbox
              // onChange={(e) => handleCheckboxChange(e, "acceptTerms")}
              >
                <div>
                  <p className="text-sm">
                    Výslovne súhlasím so začatím poskytovania služby alebo so začatím dodávania digitálneho obsahu pred uplynutím lehoty na odstúpenie od zmluvy v súlade s § 17 ods. 10 písm. c zákona č. 108/2024 Z.z. o ochrane spotrebiteľa a o zmene a doplnení niektorých zákonov.
                  </p>

                </div>
              </Checkbox>
            </Form.Item>
            <Form.Item
              name="bolSom"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject(
                        new Error("Zaškrtnite pole a potvrďte, že ste sa oboznámili s obchodnými podmienkami.")
                      ),
                },
              ]}
            >
              <Checkbox
              // onChange={(e) => handleCheckboxChange(e, "acceptTerms")}
              >
                <div>
                  <p className="text-sm">
                    Bol som riadne poučený o tom, že udelením tohto súhlasu so začatím poskytovania služieb pred uplynutím lehoty na odstúpenie od zmluvy strácam po úplnom poskytnutí služby právo na odstúpenie od zmluvy (§ 17 ods. 10 písm. b) zákona č. 108/2024 Z.z. o ochrane spotrebiteľa a o zmene a doplnení niektorých zákonov.
                  </p>

                </div>
              </Checkbox>
            </Form.Item> */}

            {/* The request is non-binding. Once the creator approves it, you can pay for the package by card online. The reservation is confirmed only after payment. */}
            <p className="text-sm sm:text-sm lg:text-base font-medium mt-2">
              Odoslanie žiadosti je nezáväzné. Keď tvorca žiadosť schváli, môžete balík zaplatiť kartou online. Rezervácia bude potvrdená až po zaplatení.
            </p>
            <ReuseButton htmlType="submit" variant="secondary" className="mt-2">
              Odoslať žiadosť o rezerváciu
            </ReuseButton>
          </ReusableForm>
        </div>
      </div>
    </Modal>
  );
};

export default ProfessionalServiceBookingModal;
