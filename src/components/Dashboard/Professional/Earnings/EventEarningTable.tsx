/* eslint-disable @typescript-eslint/no-explicit-any */
import { formatShortDate } from "@/utils/dateFormet";
import ViewDetailsTooltip from "@/components/ui/Table/ViewDetailsTooltip";
import { Space, Tag } from "antd";
import { GoEye } from "react-icons/go";
import ReuseTable from "@/utils/ReuseTable";
import { getEarningClientName } from "@/utils/earningClientName";

const EventEarningTable = ({
  data,
  total,
  page,
  limit,
  onView,
}: {
  data: any[];
  total: number;
  page: number;
  limit: number;
  onView: (record: any) => void;
}) => {

  console.log(data)
  const formatDate = (dateStr: string) => (dateStr ? formatShortDate(dateStr) : "—");

  const capitalize = (str: string) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : "—";

  const columns = [
    {
      /* title: "Client", */
      title: "Meno klienta",
      key: "client",
      render: (_: any, record: any) => <span className="font-medium">{getEarningClientName(record)}</span>,
    },
    {
      /* title: "Package / Form Title", */
      title: "Názov podujatia",
      key: "eventTitle",
      render: (_: any, record: any) => record?.eventOrderId?.title || "—",
    },
    {
      title: "Typ objednávky",
      key: "orderType",
      render: (_: any, record: any) => (
        <Tag color={record?.eventOrderId?.orderType === "direct" ? "blue" : "purple"}>
          {capitalize(record?.eventOrderId?.orderType === "direct" ? "Balík" : "Formulár")}
        </Tag>
      ),
    },
    {
      /* title: "Event Date", */
      title: "Dátum",
      key: "eventDate",
      render: (_: any, record: any) => formatDate(record?.eventOrderId?.date),
    },
    {
      title: "Čistý zárobok",
      key: "netAmount",
      render: (_: any, record: any) => (
        <span className="text-green-600 font-semibold">{record?.netAmount?.toFixed(2)}€</span>
      ),
    },
    {
      /* title: "Vyplatené", */
      title: "Vyplatenie",
      key: "paid",
      render: (_: any, record: any) => (
        <Tag color={record?.serviceProviderPaid ? "green" : "red"}>
          {record?.serviceProviderPaid ? "Vyplatené" : "Čakajúce"}
        </Tag>
      ),
      align: "center",
    },
    {
      /* title: "Action", */
      title: "Akcia",
      key: "action",
      render: (_: any, record: any) => (
        <Space size="middle">
          <ViewDetailsTooltip>
            <button
              className="!p-0 !bg-transparent !border-none !text-base-color cursor-pointer"
              onClick={() => onView(record)}
            >
              <GoEye style={{ fontSize: "24px" }} />
            </button>
          </ViewDetailsTooltip>
        </Space>
      ),
      align: "center",
    },
  ];

  return (
    <ReuseTable
      columns={columns}
      data={data}
      loading={false}
      total={total}
      limit={limit}
      page={page}
      keyValue="_id"
    />
  );
};

export default EventEarningTable;
