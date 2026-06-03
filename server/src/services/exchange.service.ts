import axios from "axios";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";

export const exchangeService = {
  // Convert amount from base to target currency using exchangerate-api.com v6.
  async convert(from: string, to: string, amount: number) {
    if (!env.apis.exchangeRate) throw ApiError.internal("Exchange Rate API key not configured");
    const url = `https://v6.exchangerate-api.com/v6/${env.apis.exchangeRate}/pair/${from.toUpperCase()}/${to.toUpperCase()}/${amount}`;
    const { data } = await axios.get(url);
    if (data.result !== "success") throw ApiError.badRequest("Currency conversion failed");
    return {
      from: from.toUpperCase(),
      to: to.toUpperCase(),
      rate: data.conversion_rate,
      amount,
      converted: data.conversion_result,
    };
  },

  async rates(base = "USD") {
    if (!env.apis.exchangeRate) throw ApiError.internal("Exchange Rate API key not configured");
    const url = `https://v6.exchangerate-api.com/v6/${env.apis.exchangeRate}/latest/${base.toUpperCase()}`;
    const { data } = await axios.get(url);
    if (data.result !== "success") throw ApiError.badRequest("Failed to fetch rates");
    return { base: base.toUpperCase(), rates: data.conversion_rates };
  },
};
