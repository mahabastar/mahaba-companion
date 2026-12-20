import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { buildPageMeta } from "@/lib/site-config";

const SECTIONS: LegalSection[] = [
  {
    "title": "Introduction",
    "paragraphs": [
      "These Booking Terms and Conditions govern all tour bookings, safari packages, excursions and related travel services provided by Biikuya Afric Company Limited, trading as Biikuya Trails Uganda. By making a booking or paying a deposit, the client acknowledges that they have read, understood and accepted these terms. The policy is intended to establish clear expectations between the company and its clients while promoting fairness, transparency and responsible tourism."
    ]
  },
  {
    "title": "Booking Confirmation",
    "paragraphs": [
      "A booking is considered confirmed only after:",
      "The client has accepted the written quotation or itinerary.",
      "The company has received the required deposit or agreed payment.",
      "The company has confirmed availability of the relevant services. A preliminary quotation or itinerary does not constitute a confirmed reservation. The company will provide written confirmation of the booking and communicate any outstanding payments or arrangements."
    ]
  },
  {
    "title": "Deposits and Payments",
    "paragraphs": [
      "The required deposit and payment schedule will be communicated in the quotation or booking confirmation. Gorilla and chimpanzee tracking permits are paid in full at the time of booking, because the wildlife authority requires payment to secure them. Clients are responsible for making payments within the agreed deadlines. Where payments are made through banks, mobile money or other payment providers, any applicable transaction charges will be communicated where known. Failure to meet agreed payment deadlines may result in the cancellation of reservations, subject to the applicable supplier conditions and any prior written agreement."
    ]
  },
  {
    "title": "Prices and Quotations",
    "paragraphs": [
      "All quotations will identify the services included and, where applicable, excluded from the package. Prices may be affected by changes in government taxes, park fees, permit charges, accommodation rates, transport costs or other supplier charges. Where a price adjustment becomes necessary before confirmation, the company will communicate the change and obtain the client's agreement before proceeding. Once a booking is confirmed, the company will not introduce arbitrary price increases."
    ]
  },
  {
    "title": "Itinerary Changes by the Company",
    "paragraphs": [
      "The company will make reasonable efforts to deliver the itinerary as confirmed. However, changes may become necessary because of weather conditions, road conditions, wildlife authority decisions, accommodation availability, safety concerns or other operational circumstances. Where a change is necessary, the company will:",
      "Inform the client as soon as reasonably possible.",
      "Explain the reason for the change.",
      "Make reasonable efforts to provide an alternative of comparable value.",
      "Communicate any material cost implications before proceeding, where practicable. The company will not deliberately substitute a confirmed service with an inferior alternative without reasonable justification."
    ]
  },
  {
    "title": "Changes Requested by the Client",
    "paragraphs": [
      "Clients who wish to change travel dates, accommodation, activities, destinations or other arrangements should submit their requests in writing. All requested changes are subject to availability and supplier approval. Additional costs arising from client-requested changes will be communicated before confirmation. The company cannot guarantee that permits, accommodation or other services can be transferred to alternative dates."
    ]
  },
  {
    "title": "Client Cancellation",
    "paragraphs": [
      "Cancellation requests must be submitted in writing through the company's official email or WhatsApp contact. For the non-permit portion of a booking, the following cancellation charges apply:",
      "These charges apply to the non-permit portion of the booking and are subject to any separately disclosed, non-refundable supplier commitments. Where a supplier has already received payment and cannot provide a refund, the unrecoverable amount may be deducted from any refund due. The company will provide a reasonable breakdown of applicable deductions."
    ],
    "bullets": [
      "60 days or more: 20%",
      "30 to 59 days: 50%",
      "15 to 29 days: 75%",
      "14 days or fewer: 100%"
    ]
  },
  {
    "title": "Cancellation by the Company",
    "paragraphs": [
      "If the company cancels a confirmed tour for reasons within its reasonable control, it will offer the client:",
      "An alternative tour or travel date of comparable value; or",
      "A refund for services paid for but not delivered. Any refund will take account of payments already made to suppliers and amounts that are legally or contractually non-refundable. Where cancellation results from circumstances beyond the company's reasonable control, the force majeure provisions in this policy will apply."
    ]
  },
  {
    "title": "Gorilla and Chimpanzee Tracking Permits",
    "paragraphs": [
      "Gorilla and chimpanzee tracking permits are subject to the rules, availability and decisions of the relevant wildlife authorities. Permit bookings are made according to the applicable authority procedures. Clients must provide accurate identification details and comply with all permit requirements. Permit refunds, cancellations, transfers and rescheduling are governed by the applicable wildlife authority rules. The company cannot guarantee a refund or transfer where the authority does not permit one. Clients should be aware that certain permits may be non-refundable or non-reschedulable. In particular, discounted low-season gorilla permits (April, May and November) cannot be rescheduled."
    ]
  },
  {
    "title": "Accommodation and Meals",
    "paragraphs": [
      "Accommodation will be arranged according to the category and facilities stated in the confirmed itinerary. Meal arrangements will be communicated in the quotation or itinerary. Special dietary requirements should be disclosed before travel. The company will communicate such requirements to accommodation providers but cannot guarantee that every provider will accommodate every request. Any accommodation substitution will be communicated to the client and should be of comparable standard where reasonably possible."
    ]
  },
  {
    "title": "Transport",
    "paragraphs": [
      "The company will arrange transport appropriate to the confirmed itinerary and the nature of the tour. Clients are expected to follow the driver's and guide's reasonable safety instructions. Departure and arrival times are estimates and may be affected by road conditions, weather, traffic, wildlife encounters and other operational circumstances. Clients must communicate any mobility requirements or special transport needs before booking."
    ]
  },
  {
    "title": "Travel Documents, Health, Age Limits and Insurance",
    "paragraphs": [
      "Clients are responsible for ensuring that they possess valid passports, visas, vaccination documentation and any other travel documents required for their journey. Clients should obtain appropriate travel insurance covering medical emergencies, evacuation, trip cancellation, personal belongings and other relevant risks. Clients must disclose relevant mobility limitations or circumstances that may affect their ability to participate safely in planned activities. Minimum ages: the wildlife authority does not allow anyone under 15 years to trek gorillas, or under 12 years to track chimpanzees. Clients must provide accurate dates of birth when booking, and permits cannot be refunded where a participant is refused entry because of age. Age and suitability for other activities will be advised at booking. The company does not provide medical advice and cannot replace the client's responsibility to obtain appropriate professional guidance before travel."
    ]
  },
  {
    "title": "Guest Conduct",
    "paragraphs": [
      "Clients are expected to behave respectfully towards guides, drivers, local communities, wildlife, accommodation staff and other travellers. The company reserves the right to discontinue a client's participation in an activity where their conduct creates a serious safety risk, breaches wildlife regulations or threatens other people's welfare. Where participation is discontinued because of a client's misconduct, no refund is guaranteed for unused services."
    ]
  },
  {
    "title": "Personal Property",
    "paragraphs": [
      "Clients are responsible for safeguarding their personal belongings, travel documents, money, electronic devices and valuables. The company and its representatives will exercise reasonable care but cannot guarantee the security of personal property. Any loss, theft or damage should be reported immediately so that reasonable assistance can be provided."
    ]
  },
  {
    "title": "Company Commitment",
    "paragraphs": [
      "Biikuya Trails Uganda is committed to delivering the services described in each confirmed itinerary with reasonable care, professionalism and transparency. The company will work with its accommodation providers, transport operators, guides and other suppliers to ensure that clients receive the agreed services."
    ]
  },
  {
    "title": "Failure to Deliver a Confirmed Service",
    "paragraphs": [
      "Where the company fails to provide a confirmed service for reasons within its reasonable control, it will investigate the matter and offer an appropriate remedy. Depending on the circumstances, this may include:",
      "Providing the originally agreed service at another available time.",
      "Arranging a suitable alternative.",
      "Refunding the amount attributable to the undelivered service.",
      "Offering reasonable compensation where justified. Any compensation will be proportionate to the nature and impact of the service failure."
    ]
  },
  {
    "title": "Accommodation Failure",
    "paragraphs": [
      "If confirmed accommodation becomes unavailable, the company will make reasonable efforts to arrange alternative accommodation of comparable standard and location. Where the alternative is materially inferior, the company will discuss an appropriate adjustment or remedy with the client."
    ]
  },
  {
    "title": "Transport Failure",
    "paragraphs": [
      "If transport arranged by the company fails because of a mechanical or operational problem within the company's reasonable control, the company will make reasonable efforts to arrange replacement transport. The company will communicate any significant delays and take reasonable steps to minimise disruption."
    ]
  },
  {
    "title": "Activity Cancellation",
    "paragraphs": [
      "Activities may be cancelled or modified because of weather, safety concerns, wildlife authority decisions, environmental conditions or supplier restrictions. Where an activity cannot be delivered, the company will communicate the reason and, where reasonably possible, offer an alternative or applicable refund. Refunds for permits and regulated activities remain subject to the relevant authority's rules."
    ]
  },
  {
    "title": "Wildlife Sightings",
    "paragraphs": [
      "Wildlife sightings are natural events and cannot be guaranteed. The company and its guides will make reasonable efforts to provide opportunities to observe wildlife according to the itinerary and applicable conservation regulations. Failure to see a particular animal, bird or other wildlife species does not, by itself, constitute failure to deliver the tour."
    ]
  },
  {
    "title": "Delays and Missed Connections",
    "paragraphs": [
      "The company will make reasonable efforts to keep the itinerary on schedule. However, delays caused by traffic, weather, road conditions, airline operations, border procedures, wildlife encounters or other external circumstances may affect the schedule. Clients should allow sufficient time between scheduled activities and onward travel connections. The company will not automatically be responsible for additional costs arising from circumstances outside its reasonable control."
    ]
  },
  {
    "title": "Refund Procedure",
    "paragraphs": [
      "Refund requests must be submitted in writing and should include the booking reference and relevant payment information. The company will review the request and communicate the applicable refund calculation. Where a refund is approved, the company will aim to process it within 30 calendar days after the refund amount and required payment details have been verified. Where the refund depends on a third-party supplier, processing may take longer. The company will communicate any material delay."
    ]
  },
  {
    "title": "Compensation and Liability Limitations",
    "paragraphs": [
      "Compensation will be assessed according to the actual service failure, the amount paid for the affected service and the circumstances surrounding the incident. The company will not be liable for losses caused solely by circumstances beyond its reasonable control, subject to applicable law. Adventure and wildlife activities carry inherent risks. Clients take part in them voluntarily and must follow the instructions of guides and rangers. Subject to applicable law, the company's liability for any single booking is limited to the amount paid by the client for that booking, except for losses caused by the company's negligence, fraud or wilful misconduct. Nothing in this policy is intended to exclude liability where exclusion is prohibited by law, including liability for fraud, wilful misconduct, death or personal injury caused by negligence, or other non-excludable legal obligations."
    ]
  },
  {
    "title": "Force Majeure",
    "paragraphs": [
      "Force majeure refers to exceptional circumstances beyond the reasonable control of the company that prevent or materially affect the delivery of a tour. Such circumstances may include:",
      "Natural disasters and severe weather.",
      "Government restrictions or regulatory changes.",
      "Civil unrest, war or security emergencies.",
      "Epidemics or public health emergencies.",
      "Closure of national parks or protected areas.",
      "Other exceptional events that make performance impossible or unsafe. Where such circumstances arise, the company will communicate with affected clients and make reasonable efforts to arrange alternative services, rescheduling or refunds where available. Any refund will be subject to recoverable supplier payments, applicable regulations and the circumstances of the event."
    ]
  },
  {
    "title": "Complaints and Dispute Resolution",
    "paragraphs": [
      "Clients should report service concerns as soon as reasonably possible so that the company has an opportunity to investigate and resolve them during the trip. Formal complaints should be submitted through the company's official email or WhatsApp contact. The company aims to:",
      "Acknowledge complaints within 5 working days.",
      "Provide a substantive response within 30 calendar days. Where a complaint requires further investigation, the company will explain the reason for the delay. The company will first seek to resolve disputes through good-faith communication. Where resolution is not possible, the parties may pursue remedies available under applicable Ugandan law."
    ]
  },
  {
    "title": "Privacy and Personal Information",
    "paragraphs": [
      "The company may collect personal information necessary to process bookings, arrange permits, make accommodation reservations and deliver travel services. Client information will be handled responsibly and shared with relevant service providers only where necessary for the delivery of the agreed services or where required by law. The company will take reasonable steps to protect client information against unauthorised access, disclosure or misuse."
    ]
  },
  {
    "title": "Governing Law and Jurisdiction",
    "paragraphs": [
      "These terms and any dispute arising from them or from a booking are governed by the laws of the Republic of Uganda. Subject to Section 25, the courts of Uganda have jurisdiction over any such dispute."
    ]
  },
  {
    "title": "Acceptance of Terms",
    "paragraphs": [
      "By confirming a booking or making the required payment, the client confirms that they have read, understood and accepted these Booking Terms, Conditions and Compensation Policy. The company encourages clients to request clarification of any provision before making payment. These terms should be read together with the client's confirmed quotation, itinerary and any written booking-specific arrangements."
    ]
  }
];

export const Route = createFileRoute("/terms")({
  head: () => ({
    ...buildPageMeta({
      title: "Booking Terms, Conditions and Compensation Policy | Biikuya Trails",
      description: "Booking terms, cancellation charges, refunds, compensation and liability policy for Biikuya Trails Uganda.",
      path: "/terms",
    }),
  }),
  component: () => (
    <LegalPage
      eyebrow="Legal"
      title="Booking Terms, Conditions and Compensation Policy"
      updated="December 2026"
      intro="Policy Version 1.0 | Effective December 2026. Biikuya Afric Company Limited, trading as Biikuya Trails Uganda. Company registration no. 80046160141784. UTB licence no.: ____________________ (to be inserted on issue). Website: www.biikuyatrailsuganda.com. Email: biikuyaafric@gmail.com. Telephone / WhatsApp: +256 755 393233 / +256 774 959383."
      sections={SECTIONS}
      related={{ label: "Privacy Policy", to: "/privacy" }}
    />
  ),
});
