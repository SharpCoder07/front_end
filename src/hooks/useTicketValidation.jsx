import { useMemo } from "react";

export function useTicketValidation({ activeTab, customerProducts, subscriptions }) {
  const today = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  }, []);

  return useMemo(() => {
    // ======= SUPPORT TAB =======
    if (activeTab === "support") {
      const hasAnyProducts = customerProducts.length > 0;

      if (!hasAnyProducts) {
        return {
          blocked: true,
          reason: "No products found for this customer. Please add a product before creating a ticket.",
        };
      }

      const hasValidProduct = customerProducts.some((item) => {
        const categoryType = item.product?.category?.type;
        const expiryDate = item.expiry_date ? new Date(item.expiry_date) : null;

        if (categoryType === "subscription") {
          // Valid if no expiry or expiry in future
          return !expiryDate || expiryDate >= today;
        }

        // Non-subscription product is always valid
        return true;
      });

      if (!hasValidProduct) {
        return {
          blocked: true,
          reason: "All subscription products are expired. Please renew to create a support ticket.",
        };
      }

      return { blocked: false, reason: "" };
    }

    // ======= SUBSCRIPTION TAB =======
    if (activeTab === "subscription") {
      if (subscriptions.length === 0) {
        return {
          blocked: true,
          reason: "No active subscription found. Please purchase a subscription plan to create tickets.",
        };
      }

      const allExpired = subscriptions.every((item) => {
        const endDate = item.end_date ? new Date(item.end_date) : null;
        return endDate && endDate < today;
      });

      if (allExpired) {
        return {
          blocked: true,
          reason: "All your subscriptions are expired. Please renew to create a subscription ticket.",
        };
      }

      const hasExceededTickets = subscriptions.some((item) => {
        const used = item.subscriptionTickets?.length || 0;
        const allowed = item.plan?.no_of_tickets || 0;
        return used >= allowed;
      });

      if (hasExceededTickets) {
        return {
          blocked: true,
          reason: "You have used all your allowed tickets for your subscription plan.",
        };
      }

      return { blocked: false, reason: "" };
    }

    // ======= DEFAULT CASE =======
    return { blocked: false, reason: "" };
  }, [activeTab, customerProducts, subscriptions, today]);
}
