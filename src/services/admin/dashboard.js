import client from '@/utils/axios';

export const getTotalSoldBooks = async () => {
  const res = await client.get("/api/dashboard/stats/total-sold");
  return res.data.data;
};
export const getTotalStockBooks = async () => {
  const res = await client.get("/api/dashboard/stats/total-stock");
  return res.data.data;
};
export const getTotalRevenue = async () => {
  const res = await client.get("/api/dashboard/stats/total-revenue");
  return res.data.data;
};
export const getTopBookSold = async (limit = 5) => {
  const res = await client.get("/api/dashboard/stats/top-sold", { params: { limit } });
  return res.data.data;
};
export const getAllBookStock = async () => {
  const res = await client.get("/api/dashboard/stats/stock");
  return res.data.data;
};
export const getRevenueStats = async (...args) => {
  if (args.length === 1 && typeof args[0] === "object") {
    const { startDate, endDate, groupBy } = args[0];
    const res = await client.get("/api/dashboard/stats/revenue", {
      params: { type: groupBy, startDate, endDate },
    });
    return res.data?.data ?? res.data;
  }
  const [type, year, month] = args;
  const res = await client.get("/api/dashboard/stats/revenue", {
    params: { type, year, month },
  });
  return res.data?.data ?? res.data;
};
export const getMonthlySoldQuantity = async () => {
  const res = await client.get("/api/dashboard/stats/sold-quantity");
  return res.data.data;
};
export const getTopSpenders = async (limit = 5) => {
  const res = await client.get("/api/dashboard/stats/top-spenders", { params: { limit } });
  return res.data.data;
};
export const getTotalDeliveredOrders = async () => {
  const res = await client.get("/api/dashboard/stats/total-orders");
  return res.data.data;
};
export const getTotalUsers = async () => {
  const res = await client.get("/api/dashboard/stats/total-users");
  return res.data.data;
};