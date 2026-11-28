/* eslint-disable @typescript-eslint/no-explicit-any */

// Name of the client of an event earning. The billing choice (company or private person) is stored
// on the payment record, and also on the order when it is populated.
// Company order: the company name. Private order: the person's name.
export const getEarningClientName = (record: any): string => {
  const order = record?.eventOrderId || {};
  const user = record?.userId || {};
  const isCompany = order?.isRegisterAsCompany ?? record?.isRegisterAsCompany;
  const companyName = order?.companyName || record?.companyName || user?.companyName;

  if (isCompany && companyName) return companyName;
  return order?.name || record?.name || user?.name || "—";
};
