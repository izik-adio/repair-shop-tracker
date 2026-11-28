import { getJobBalance } from "./utils/payment";

function cleanPhoneNumber(phone) {
  // remove space bracket hyphen and all non bracket no
  let number = String(phone).replace(/\D/g, "");
  //   remove international prefix
  if (number.startsWith("00")) {
    number = number.slice(2);
  }

  //   handle NGN country code
  if (number.startsWith("234")) {
    number = number.slice(3);
  }

  // remove leading zero
  if (number.startsWith("0")) {
    number = number.slice(1);
  }

  // validate length
  if (number.length !== 10) {
    return "";
  }

  // return standardized num

  return "234" + number;
}

function buildReadyLink(job, shopName) {
  const cleanPhone = Number(cleanPhoneNumber(job.phone));
  const msg = `Good day ${job.customerName}! Your ${job.deviceModel} is repaired, tested and ready for pickup at ${shopName}.
Outstanding balance: ₦${getJobBalance(job)}
Warranty: 30 days.
Thank you!`;

  // return error message if phone-number is wrong
  return cleanPhone === 0
    ? [false, `The Phone Number: ${job.phone} is incorrect`]
    : [true, `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`];
}

function buildQuoteLink(job, shopName) {
  const cleanPhone = Number(cleanPhoneNumber(job.phone));
  const msg = `Hello ${job.customerName}, this is ${shopName}.
We have diagnosed your ${job.deviceModel}.
Fault: ${job.fault}
Total repair cost: ₦${job.quotedCost}
Deposit needed for parts: ₦${job.quotedCost / 2}
Please reply to confirm if we should proceed.`;

  // return error message if phone-number is wrong
  return cleanPhone === 0
    ? [false, `The Phone Number: ${job.phone} is incorrect`]
    : [true, `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`];
}

export function handleClick(job, shopName) {
  // if the status is ready call the ready function otherwise the quote function
  const response =
    job.status == "ready"
      ? buildReadyLink(job, shopName)
      : buildQuoteLink(job, shopName);

  return job.quotedCost === 0
    ? [false, `The Quoted Cost is not set yet`]
    : response;
}
