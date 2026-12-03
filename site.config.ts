// One place for everything the owner has not decided yet.
// Change the name here and it changes on every page.
export const site = {
  // Name chosen by the owner 2026-12-03 to match tnschoolguide.com.
  // The domain is not connected to this site yet.
  nameTa: "தமிழ்நாடு பள்ளி வழிகாட்டி",
  nameEn: "TN School Guide",
  taglineTa: "தமிழ்நாடு அரசுப் பாடநூல்களை அடிப்படையாகக் கொண்ட இலவசப் பாடக் குறிப்புகள்",
  taglineEn: "Free study notes based on Tamil Nadu State Board textbooks",
  // PLACEHOLDER: the owner will supply a real contact address.
  contactEmail: "",
  officialTextbookPortal: "https://www.tntextbooks.in/",
  trustName: "Aazhli Trust",
};

// Donation page. The owner fills these in; nothing here is guessed.
export const donate = {
  // PLACEHOLDER: put the QR picture in public/ and write its file name here,
  // for example "/donate-qr.png". While empty, the page says the QR is coming.
  qrImage: "",
  // PLACEHOLDER: the UPI ID shown under the QR so people can check the payee.
  upiId: "",
  // Name people should see in their UPI app before paying.
  payeeName: "Aazhli Trust",
  // Date the account below was last brought up to date.
  updated: "2026-12-03",
  // Money received, in rupees. Add a line for every month.
  received: [] as { when: string; what: string; amount: number }[],
  // Money spent, in rupees. Every spend goes here.
  spent: [
    { when: "2026-12", what: "tnschoolguide.com இணைய முகவரி, 3 ஆண்டுகள் (domain name, 3 years)", amount: 2999 },
  ] as { when: string; what: string; amount: number }[],
};
