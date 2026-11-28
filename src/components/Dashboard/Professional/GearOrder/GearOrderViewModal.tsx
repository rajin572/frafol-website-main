import { Modal } from "antd";
import CreateConversionButton from "@/components/Professional/CreateConversionButton";
import Image from "next/image";
import { AllImages } from "../../../../../public/assets/AllImages";
import { IGearOrder } from "@/types";
import { getMediaUrl } from "@/utils/mediaUrl";
import { formatDate } from "@/utils/dateFormet";
import { buildGearInvoices } from "@/utils/invoice/gearInvoices";
import { creatorFinalInvoice, creatorPaymentInvoice } from "@/utils/invoice/assembleInvoices";
import { downloadInvoices } from "@/utils/invoice/downloadInvoices";

interface GearOrderViewModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: IGearOrder | null;
  showCancelModal?: (record: IGearOrder) => void;
  showDeliverModal?: (record: IGearOrder) => void;
}
const GearOrderViewModal: React.FC<GearOrderViewModalProps> = ({
  isViewModalVisible,
  handleCancel,
  currentRecord,
  showCancelModal,
  showDeliverModal,
}) => {

  console.log(currentRecord);

  // The seller only gets their own (seller -> customer) invoices, one button each: the payment
  // one for every order that is not cancelled, the final one once the order is delivered.
  const hasPaymentInvoice = !!currentRecord && currentRecord?.orderStatus !== "cancelled";
  const hasFinalInvoice = currentRecord?.orderStatus === "delivered";

  const handlePaymentInvoiceDownload = (record: IGearOrder) =>
    downloadInvoices(
      creatorPaymentInvoice(buildGearInvoices(record)),
      `${record?.orderId}-faktura-platba.pdf`
    );

  const handleFinalInvoiceDownload = (record: IGearOrder) =>
    downloadInvoices(
      creatorFinalInvoice(buildGearInvoices(record)),
      `${record?.orderId}-faktura-konecna.pdf`
    );

  return (
    <Modal
      open={isViewModalVisible}
      onCancel={handleCancel}
      footer={null}
      className="lg:!w-[1000px]"
    >
      <div className="p-3 space-y-6">
        {/* Product Card */}
        <div className="bg-white rounded-lg border border-[#E1E1E1] p-4 flex items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <Image
              src={
                currentRecord?.gearMarketplaceId?.gallery?.[0]
                  ? getMediaUrl(currentRecord?.gearMarketplaceId?.gallery?.[0])
                  : AllImages?.product
              }
              alt={currentRecord?.gearMarketplaceId?.name || "Product Image"}
              width={80}
              height={80}
              className="shrink-0"
            />
            <div className="min-w-0">
              <h2 className="text-lg font-medium break-words">
                {currentRecord?.gearMarketplaceId?.name || "Product Name"}
              </h2>
            </div>
          </div>
          <div className="shrink-0 text-right">
            {/* <span className=" text-sm">Price</span> */}
            <span className=" text-sm">Cena</span>
            <p className="text-xl font-semibold">
              {currentRecord?.gearMarketplaceId?.mainPrice?.toFixed(2) || 0}€
            </p>
          </div>
        </div>

        {/* Order Information */}
        <div className="bg-white rounded-lg border border-[#E1E1E1] p-4">
          {/* <h3 className="font-semibold mb-2">Order Information</h3> */}
          <h3 className="font-semibold mb-2">Informácie o objednávke</h3>
          <div className="text-sm space-y-1">
            <p>
              {/* <span className="font-semibold">Order ID:</span> */}
              <span className="font-semibold">ID objednávky:</span>{" "}
              {currentRecord?.orderId || "N/A"}
            </p>
            <p>
              {/* <span className="font-semibold">Client Name:</span> */}
              <span className="font-semibold">Meno klienta:</span>{" "}
              {currentRecord?.loginAsCompany
                ? currentRecord?.companyName
                : currentRecord?.name}
            </p>
            <p>
              {/* <span className="font-semibold">Mobile Number:</span> */}
              <span className="font-semibold">Telefónne číslo:</span>{" "}
              {currentRecord?.mobileNumber || "N/A"}
            </p>
            <p>
              {/* <span className="font-semibold">Date:</span> */}
              <span className="font-semibold">Dátum:</span>{" "}
              {currentRecord?.createdAt
                ? formatDate(currentRecord?.createdAt)
                : "N/A"}
            </p>
            <p>
              {/* <span className="font-semibold">Payment By Admin:</span> */}
              <span className="font-semibold">Platba od administrátora:</span>{" "}
              {currentRecord?.paymentStatus === "pending"
                ? "Čakajúca"
                : currentRecord?.paymentStatus
                ? currentRecord?.paymentStatus?.charAt(0)?.toUpperCase() +
                currentRecord?.paymentStatus?.slice(1)
                : "N/A"}
            </p>
          </div>
        </div>

        {/* Contact the buyer */}
        <div className="bg-white rounded-lg border border-[#E1E1E1] p-4 flex items-center justify-between gap-3">
          <p className="text-sm">
            <span className="font-semibold">Kupujúci:</span>{" "}
            {currentRecord?.clientId?.name}
          </p>
          <CreateConversionButton
            userId={currentRecord?.clientId?._id}
            name={currentRecord?.clientId?.name}
            label="Napísať kupujúcemu"
            className="!w-fit"
          />
        </div>

        {/* Summary & Payment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Order Summary */}
          <div className="bg-white rounded-lg border border-[#E1E1E1] p-4">
            {/* <h3 className="font-semibold mb-4">Order Summary</h3> */}
            <h3 className="font-semibold mb-4">Zhrnutie objednávky</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                {/* <span>Price :</span> */}
                <span>Cena:</span>
                <span className="text-black">
                  {currentRecord?.gearMarketplaceId?.price?.toFixed(2)}€
                </span>
              </div>
              <div className="flex justify-between">
                <span>DPH :</span>
                <span className="text-black">
                  {currentRecord?.gearMarketplaceId?.totalVatAmount?.toFixed(2)}€
                </span>
              </div>
              <div className="flex justify-between">
                {/* <span>Service Charge :</span> */}
                <span>Servisný poplatok:</span>
                <span className="text-black">
                  {currentRecord?.gearMarketplaceId?.platformCommission?.toFixed(2)}€
                </span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                {/* <span>Sub Total :</span> */}
                <span>Medzisúčet:</span>
                <span className="text-black font-medium">
                  {currentRecord?.gearMarketplaceId?.mainPrice?.toFixed(2)}€
                </span>
              </div>
              <div className="flex justify-between">
                {/* <span>Shipping Charge :</span> */}
                <span>Poštovné:</span>
                <span className="text-black font-medium">
                  {currentRecord?.gearMarketplaceId?.shippingCompany?.price?.toFixed(
                    2
                  )}
                  €
                </span>
              </div>
              <div className="border-t pt-2 flex justify-between font-semibold text-black">
                {/* <span>Total :</span> */}
                <span>Celková suma:</span>
                {(
                  (currentRecord?.gearMarketplaceId?.mainPrice || 0) +
                  (currentRecord?.gearMarketplaceId?.shippingCompany?.price ||
                    0)
                ).toFixed(2)}{" "}
                €
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <div className="bg-white rounded-lg border border-[#E1E1E1] p-4">
            {/* <h3 className="font-semibold mb-4">Payment Details</h3> */}
            <h3 className="font-semibold mb-4">Detaily platby</h3>
            <div className="text-sm ">
              <p>
                {/* <span className="font-semibold">Transaction ID:</span> */}
                <span className="font-semibold">ID transakcie:</span>{" "}
                {currentRecord?.paymentId?.transactionId || "N/A"}
              </p>
              <p>
                {/* <span className="font-semibold">Payment Method:</span> */}
                <span className="font-semibold">Spôsob platby:</span>{" "}
                {currentRecord?.paymentId?.paymentMethod || "N/A"}
                Card
              </p>
            </div>
          </div>
        </div>

        {/* Shipping Method */}
        <div className="bg-white rounded-lg border border-[#E1E1E1] p-4">
          {/* <h3 className="font-semibold mb-2">Preferred Shipping Method</h3> */}
          <h3 className="font-semibold mb-2">Uprednostňovaná spôsob dopravy</h3>
          <p className="text-sm ">
            {currentRecord?.gearMarketplaceId?.shippingCompany?.name} -{" "}
            {currentRecord?.gearMarketplaceId?.shippingCompany?.price?.toFixed(2)}€
          </p>
        </div>

        {/* Shipping Address */}
        <div className="bg-white rounded-lg border border-[#E1E1E1] p-4">
          {/* <h3 className="font-semibold mb-2">Shipping Address</h3> */}
          <h3 className="font-semibold mb-2">Doručovacia adresa</h3>
          <p className="text-sm ">
            {[currentRecord?.shippingAddress, currentRecord?.town, currentRecord?.postCode]
              .filter(Boolean)
              .join(", ")}
          </p>
          <p className="text-sm mt-1">
            {/* <span className="font-semibold">Email:</span> */}
            <span className="font-semibold">E-mail:</span>{" "}
            {currentRecord?.email || "N/A"}
          </p>
          <p className="text-sm mt-1">
            {/* <span className="font-semibold">Phone Number:</span> */}
            <span className="font-semibold">Telefónne číslo:</span>{" "}
            {currentRecord?.mobileNumber || "N/A"}
          </p>
        </div>

        {/* Delivery Note */}
        <div className="bg-white rounded-lg border border-[#E1E1E1] p-4">
          {/* <h3 className="font-semibold mb-2">Delivery Note</h3> */}
          <h3 className="font-semibold mb-2">Dodacia poznámka</h3>
          <p className="text-sm ">{currentRecord?.deliveryNote || "N/A"}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          {currentRecord?.orderStatus !== "delivered" &&
            currentRecord?.orderStatus !== "deliveryRequest" && (
              <button
                onClick={() => showDeliverModal?.(currentRecord!)}
                className="!bg-success hover:!bg-success text-white px-4 py-2 rounded !cursor-pointer"
              >
                {/* Mark as Shipped */}
                Označiť ako odoslané
              </button>
            )}
          {currentRecord?.orderStatus !== "delivered" &&
            currentRecord?.orderStatus !== "deliveryRequest" && (
              <button
                onClick={() => showCancelModal?.(currentRecord!)}
                className="!bg-error hover:!bg-error text-white px-4 py-2 rounded !cursor-pointer"
              >
                {/* Cancel Order */}
                Zrušiť objednávku
              </button>
            )}
        </div>
        <div className="flex gap-4">
          {hasPaymentInvoice && (
            <button
              onClick={() => handlePaymentInvoiceDownload(currentRecord as IGearOrder)}
              className="!bg-secondary-color hover:!bg-secondary-color text-white px-4 py-2 rounded !cursor-pointer"
            >
              {/* Download payment invoice */}
              Stiahnuť faktúru (platba)
            </button>
          )}
          {hasFinalInvoice && (
            <button
              onClick={() => handleFinalInvoiceDownload(currentRecord as IGearOrder)}
              className="!bg-secondary-color hover:!bg-secondary-color text-white px-4 py-2 rounded !cursor-pointer"
            >
              {/* Download final settlement invoice */}
              Stiahnuť konečnú faktúru
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default GearOrderViewModal;
