// How the site sells. Safe to use in server and client code.

// false: nobody can buy or book on the site; every product is enquiry only. The cart, checkout and
// payment code stays in place, so setting this to true turns online ordering back on.
export const ONLINE_ORDERING = false;

// Smallest number of gifts accepted in one bulk enquiry
export const MIN_ORDER_QTY = 50;

export const ORDERING_CLOSED_MESSAGE = "Online ordering is not available. Please send us a bulk order enquiry.";
