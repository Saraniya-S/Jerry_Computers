import Link from "next/link";
import type { ReactNode } from "react";
import { formatPhone, phoneNumbers, site } from "@/config/site";
import type { ShopSettings } from "@/lib/settings";

/**
 * The text of the policy pages under /policies. Shop details (address, phone, GSTIN) come from
 * Admin → Shop settings, so they stay in step with the invoices. Change LAST_UPDATED whenever the
 * wording changes.
 */
export const LAST_UPDATED = "20 December 2026";

export type PolicySlug = "terms" | "returns" | "shipping" | "service" | "privacy";
export type PolicySection = { id: string; heading: string; body: ReactNode };
export type Policy = { title: string; intro: ReactNode; sections: PolicySection[] };

const a = "font-medium text-brand underline-offset-4 hover:underline";
const P = ({ children }: { children: ReactNode }) => <p>{children}</p>;
const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="list-disc space-y-1.5 pl-5 marker:text-fg-dim">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

function shopLines(shop: ShopSettings) {
  const name = shop.legalName || site.name;
  const address = [shop.address, shop.city, [shop.state, shop.postalCode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  const phones = phoneNumbers(shop.phone).map(formatPhone).join(" or ");
  return { name, address, phones };
}

function contactSection(shop: ShopSettings, heading = "Contact us"): PolicySection {
  const { name, address, phones } = shopLines(shop);
  return {
    id: "contact",
    heading,
    body: (
      <>
        <P>Questions about this policy, an order or a repair? Reach us at:</P>
        <List
          items={[
            <>
              <strong className="font-medium text-fg">{name}</strong>
              {address && <>, {address}</>}
            </>,
            ...(phones ? [<>Phone: {phones}</>] : []),
            ...(shop.email ? [<>Email: {shop.email}</>] : []),
            ...(shop.gstin ? [<>GSTIN: {shop.gstin}</>] : []),
          ]}
        />
      </>
    ),
  };
}

const noReturnsLine = (
  <>
    <strong className="font-medium text-fg">Goods once sold will not be taken back.</strong> We do not accept returns, exchanges or refunds on
    products that have been delivered to you or collected from the shop.
  </>
);

export function getPolicy(slug: PolicySlug, shop: ShopSettings): Policy {
  const { name } = shopLines(shop);
  const jurisdiction = "Eraniel, Kanniyakumari District, Tamil Nadu";

  switch (slug) {
    case "terms":
      return {
        title: "Terms and conditions",
        intro: (
          <>
            These terms apply when you use this website, create an account, buy from us or book a service with {name}. By placing an order or a
            service request you agree to them. Please read the <strong className="font-medium text-fg">no-returns rule</strong> in section 6 before
            you buy.
          </>
        ),
        sections: [
          {
            id: "about",
            heading: "1. Who we are",
            body: (
              <P>
                This website is run by {name}, a computer sales and service shop in {shop.city || "Kanniyakumari District"}, {shop.state || "Tamil Nadu"}
                . &ldquo;We&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo; mean {name}; &ldquo;you&rdquo; means the person or business using the site,
                buying from us or booking a service.
              </P>
            ),
          },
          {
            id: "account",
            heading: "2. Your account",
            body: (
              <List
                items={[
                  "Give us your real name, phone number, email and delivery address, and keep them up to date. Orders and invoices are made out to the details on your account.",
                  "Keep your sign-in to yourself. You are responsible for orders and requests placed from your account.",
                  "Business customers must give a correct GSTIN if they want it on the invoice; we cannot change an invoice once it has been issued for the wrong GSTIN.",
                  "We may suspend an account that is used for fraud, abuse of our staff, or repeated fake orders.",
                ]}
              />
            ),
          },
          {
            id: "products",
            heading: "3. Products, prices and stock",
            body: (
              <List
                items={[
                  "All prices are in Indian Rupees and include GST. The delivery charge is shown separately at checkout before you pay.",
                  "Photos are for illustration. Colour, packaging and minor design details may differ from the picture. Specifications are as published by the manufacturer.",
                  "Prices and stock can change without notice. If a product is listed at a clearly wrong price or turns out to be out of stock, we may cancel the order and give you a full refund of anything you paid.",
                  "Check that a product suits your needs (compatibility, size, ports, software, power) before ordering. Ask us if you are unsure — we are happy to advise before you buy, because we cannot take products back afterwards.",
                ]}
              />
            ),
          },
          {
            id: "orders",
            heading: "4. Orders",
            body: (
              <>
                <P>
                  Placing an order is an offer to buy. The contract is made when we confirm your order. We may decline or cancel an order — for
                  example if the address is outside the area we deliver to, the price or stock was wrong, or we suspect fraud — and if you have paid,
                  we refund you in full.
                </P>
                <P>
                  You can ask us to cancel an order only <strong className="font-medium text-fg">before it is dispatched</strong>. Call or message the
                  shop with your order number. Once it has been handed to the courier it cannot be cancelled.
                </P>
              </>
            ),
          },
          {
            id: "payment",
            heading: "5. Payment",
            body: (
              <List
                items={[
                  "You can pay online through Razorpay (UPI, cards, net banking, wallets) or, where it is offered for every item in your cart, cash on delivery.",
                  "We never see or store your card or bank details; Razorpay handles them.",
                  "An online order that is not paid within the time allowed is cancelled automatically.",
                  "Your GST invoice is emailed as a PDF once payment is received, and is also available in your account.",
                  "For business customers billed on credit, interest at 18% per year is charged on amounts not paid within the agreed time.",
                ]}
              />
            ),
          },
          {
            id: "no-returns",
            heading: "6. No returns, no exchanges",
            body: (
              <>
                <P>{noReturnsLine}</P>
                <P>
                  This applies to every product we sell, including opened, unopened, sealed and software products, and to products you no longer
                  want, ordered by mistake, or found incompatible with your system. See our{" "}
                  <Link href="/policies/returns" className={a}>
                    Returns policy
                  </Link>{" "}
                  for what to do if something arrives damaged or is not what you ordered.
                </P>
              </>
            ),
          },
          {
            id: "refunds",
            heading: "7. Refunds",
            body: (
              <>
                <P>
                  We refund money only when an order is cancelled before dispatch (by you or by us), or when a parcel comes back to us undelivered (see
                  our{" "}
                  <Link href="/policies/shipping#undelivered" className={a}>
                    Shipping policy
                  </Link>
                  ). A refund is never given for a product that has been delivered.
                </P>
                <List
                  items={[
                    "Online payments are refunded to the same UPI ID, card, bank account or wallet through Razorpay. Banks usually take 5–7 working days to show it.",
                    "Cash on delivery orders are cancelled before any money is taken, so there is nothing to refund.",
                  ]}
                />
              </>
            ),
          },
          {
            id: "warranty",
            heading: "8. Warranty",
            body: (
              <>
                <P>
                  Products carry the <strong className="font-medium text-fg">manufacturer&rsquo;s warranty</strong>, on the manufacturer&rsquo;s
                  terms and conditions. A product that develops a fault is repaired or replaced by the manufacturer or its service centre under that
                  warranty — it is not taken back by us. We will help you raise the claim, and you can bring warranty items to our shop for us to
                  forward where the brand allows it.
                </P>
                <P>Warranty does not cover:</P>
                <List
                  items={[
                    "physical damage, cracks, dents, broken ports or screens, or mishandling;",
                    "liquid damage, rust, burns, or damage from power surges, lightning or an unsuitable power supply;",
                    "products with broken, removed or tampered warranty seals or serial labels, or opened or repaired by anyone not authorised by the brand;",
                    "software problems, viruses, lost passwords or lost data;",
                    "consumables such as ink, toner, ribbons and batteries beyond what the manufacturer covers.",
                  ]}
                />
                <P>Keep your invoice: the manufacturer will ask for it.</P>
              </>
            ),
          },
          {
            id: "services",
            heading: "9. Repairs and on-site service",
            body: (
              <P>
                Service requests, repairs, installation and on-site visits are covered by our{" "}
                <Link href="/policies/service" className={a}>
                  Service policy
                </Link>
                , which forms part of these terms.
              </P>
            ),
          },
          {
            id: "data",
            heading: "10. Your data on devices",
            body: (
              <P>
                Back up your data before you hand over a device or ask us to install or upgrade anything. We take care, but we are not responsible for
                loss of data, software or settings on any device you buy from us or give us for service.
              </P>
            ),
          },
          {
            id: "liability",
            heading: "11. Our liability",
            body: (
              <P>
                As far as the law allows, our total liability for any order or service is limited to the amount you paid us for it. We are not liable
                for indirect losses such as lost business, lost profit or lost data. Nothing in these terms takes away rights you have under the
                Consumer Protection Act, 2019 that cannot be excluded.
              </P>
            ),
          },
          {
            id: "site",
            heading: "12. Using this website",
            body: (
              <P>
                Do not misuse the site — for example by trying to get into other people&rsquo;s accounts, placing fake orders or service requests, or
                copying our content and photos. Product names and logos belong to their owners.
              </P>
            ),
          },
          {
            id: "law",
            heading: "13. Governing law",
            body: (
              <P>
                These terms are governed by the laws of India. Any dispute is subject to the jurisdiction of the courts at {jurisdiction} only.
              </P>
            ),
          },
          {
            id: "changes",
            heading: "14. Changes to these terms",
            body: (
              <P>
                We may update these terms from time to time. The version on this page when you place an order or a service request is the one that
                applies to it.
              </P>
            ),
          },
          contactSection(shop, "15. Contact us"),
        ],
      };

    case "returns":
      return {
        title: "Returns policy",
        intro: <>{noReturnsLine}</>,
        sections: [
          {
            id: "no-returns",
            heading: "We do not accept returns",
            body: (
              <>
                <P>All sales are final. We do not take back, exchange or refund a product once it has been delivered or collected, including when:</P>
                <List
                  items={[
                    "you have changed your mind or no longer need it;",
                    "it was ordered by mistake, or in the wrong model, size, colour or quantity;",
                    "it is not compatible with your computer, software or other equipment;",
                    "the box has been opened, the seal broken, or the product used or registered;",
                    "a cheaper price is found elsewhere later.",
                  ]}
                />
                <P>Please ask us before you order if you are not sure a product is right for you.</P>
              </>
            ),
          },
          {
            id: "faulty",
            heading: "If a product develops a fault",
            body: (
              <P>
                A faulty product is handled under the manufacturer&rsquo;s warranty — repaired or replaced by the brand or its authorised service
                centre — not returned to us. Bring it to the shop or call us and we will help you raise the warranty claim. See section 8 of our{" "}
                <Link href="/policies/terms#warranty" className={a}>
                  Terms and conditions
                </Link>{" "}
                for what warranty does not cover.
              </P>
            ),
          },
          {
            id: "damaged",
            heading: "Damaged in transit or wrong item sent",
            body: (
              <>
                <P>This is not a return, but a problem with our delivery, and we will put it right. To be eligible:</P>
                <List
                  items={[
                    "Check the parcel before accepting it. If the box is crushed, wet, torn or the seal is tampered with, refuse it or note it with the courier.",
                    "Record an unedited video while opening the parcel, showing the label and the product.",
                    "Tell us within 48 hours of delivery, with your order number, photos and the video.",
                    "Keep the product, box, accessories, manuals and invoice exactly as they arrived.",
                  ]}
                />
                <P>
                  Once we have checked it, we will replace the product or send the right one. Claims made after 48 hours or without an opening video
                  cannot be accepted.
                </P>
              </>
            ),
          },
          {
            id: "cancel",
            heading: "Cancelling before dispatch",
            body: (
              <P>
                You can ask us to cancel an order until it is dispatched. Online payments for a cancelled order are refunded in full to the original
                payment method, usually within 5–7 working days. Once the order has been dispatched it cannot be cancelled. If you refuse a parcel that
                was correctly sent and it comes back to us unopened, the amount you paid is refunded after deducting the delivery and return
                courier charges.
              </P>
            ),
          },
          {
            id: "repairs",
            heading: "Repairs and parts fitted by us",
            body: (
              <P>
                Service charges and parts supplied as part of a repair are not refundable once the work is done. See our{" "}
                <Link href="/policies/service" className={a}>
                  Service policy
                </Link>
                .
              </P>
            ),
          },
          contactSection(shop),
        ],
      };

    case "shipping":
      return {
        title: "Shipping policy",
        intro: <>How we deliver orders placed on this website.</>,
        sections: [
          {
            id: "where",
            heading: "Where we deliver",
            body: <P>We deliver to addresses in India. If we cannot reach your address, we will tell you and cancel the order with a full refund.</P>,
          },
          {
            id: "charges",
            heading: "Delivery charges",
            body: <P>A delivery charge is added to each order and shown at checkout before you pay. It is not refundable once the order is dispatched.</P>,
          },
          {
            id: "when",
            heading: "When your order is dispatched",
            body: (
              <List
                items={[
                  "We dispatch after we confirm your order, and for online payments, after the payment is received.",
                  "Most in-stock items leave the shop within 1–3 working days. Delivery times after that depend on the courier and your location, and are estimates, not guarantees.",
                  "When the order ships you can see the courier and tracking number in My account → Orders.",
                ]}
              />
            ),
          },
          {
            id: "receiving",
            heading: "Receiving your parcel",
            body: (
              <>
                <List
                  items={[
                    "Someone must be available at the address to receive it. For cash on delivery, keep the exact amount ready.",
                    "Check the outer box before accepting. Refuse a parcel that is visibly damaged or tampered with.",
                    "Record a video while opening it, and report any transit damage or wrong item within 48 hours.",
                  ]}
                />
                <P>
                  Products become your responsibility once delivered. As we do not accept returns, please read our{" "}
                  <Link href="/policies/returns" className={a}>
                    Returns policy
                  </Link>
                  .
                </P>
              </>
            ),
          },
          {
            id: "undelivered",
            heading: "Undelivered parcels",
            body: (
              <P>
                If a parcel comes back to us because the address was wrong, nobody was available, or it was refused without a valid reason, we can
                send it again for a fresh delivery charge. For paid orders that you no longer want delivered, the amount is refunded after deducting
                the delivery and return courier charges.
              </P>
            ),
          },
          contactSection(shop),
        ],
      };

    case "service":
      return {
        title: "Service policy",
        intro: <>Terms for repairs, installation, maintenance and on-site visits by {name}.</>,
        sections: [
          {
            id: "requests",
            heading: "Booking a service",
            body: (
              <List
                items={[
                  "You can book online, by phone or at the shop. Each job gets a service number; keep it for updates and collection.",
                  "Your preferred date and time is a request. The visit or bench time is fixed when we confirm it with you.",
                  "Describe the problem honestly and tell us about any earlier repairs, drops or liquid spills.",
                ]}
              />
            ),
          },
          {
            id: "estimates",
            heading: "Inspection, estimates and approval",
            body: (
              <List
                items={[
                  "We inspect the device and tell you what we found and what it will cost before doing chargeable work.",
                  "Any inspection or visit charge we tell you about before starting is payable even if you decide not to go ahead with the repair.",
                  "If more faults are found during the repair, we ask you again before going beyond the agreed estimate.",
                  "Parts depend on availability. Waiting for parts can delay the job; we will keep you informed.",
                ]}
              />
            ),
          },
          {
            id: "onsite",
            heading: "On-site visits",
            body: (
              <List
                items={[
                  `We visit within Kanniyakumari District${shop.visitRadiusKm ? ` and up to ${shop.visitRadiusKm} km beyond it` : ""}.`,
                  "An adult must be present during the visit, and the site must be safe to work in, with power available.",
                  "Some faults cannot be fixed on site; the device may need to come to the shop.",
                ]}
              />
            ),
          },
          {
            id: "data",
            heading: "Your data",
            body: (
              <P>
                Back up your data before handing over a device. Repairs, part replacement or a fresh operating system install can erase it. We are not
                responsible for lost data, software, licences or settings. We do not install pirated software.
              </P>
            ),
          },
          {
            id: "accessories",
            heading: "Accessories and condition",
            body: (
              <P>
                We record the accessories you leave with the device (charger, bag, cables) on the job. Please do not leave memory cards, pen drives or
                SIM cards inside. Devices that are already damaged, wet or previously opened may get worse during repair; we will tell you if we see
                this risk.
              </P>
            ),
          },
          {
            id: "payment",
            heading: "Payment and collection",
            body: (
              <List
                items={[
                  "Pay the service bill when you collect the device or when on-site work is completed.",
                  "Bring your service number or the phone number used to book when collecting.",
                  "Devices not collected within 30 days of our telling you they are ready are kept at your risk, and after 90 days we may dispose of them to recover our charges.",
                ]}
              />
            ),
          },
          {
            id: "warranty",
            heading: "Service warranty and refunds",
            body: (
              <P>
                Any warranty on our repair work is written on your service bill. New parts we fit carry their manufacturer&rsquo;s warranty. Service
                charges and parts fitted are not refundable once the work is done; physical or liquid damage after collection is not covered.
              </P>
            ),
          },
          contactSection(shop),
        ],
      };

    case "privacy":
      return {
        title: "Privacy policy",
        intro: <>How {name} collects, uses and protects your personal information.</>,
        sections: [
          {
            id: "collect",
            heading: "What we collect",
            body: (
              <List
                items={[
                  "Account details: your name, email, phone number, and GSTIN if you are a business.",
                  "Delivery and service addresses, and a map location if you share one for an on-site visit.",
                  "Orders, invoices, payments and service requests, including device details and serial numbers.",
                  "If you sign in with Google, your Google account's name and email.",
                ]}
              />
            ),
          },
          {
            id: "use",
            heading: "How we use it",
            body: (
              <List
                items={[
                  "To create your account and let you sign in.",
                  "To process, deliver and invoice your orders, and to keep GST and accounting records as the law requires.",
                  "To schedule and carry out repairs and visits, and send you updates about them.",
                  "To answer your questions and prevent fraud.",
                ]}
              />
            ),
          },
          {
            id: "share",
            heading: "Who we share it with",
            body: (
              <>
                <P>We do not sell your personal information. We share only what is needed with:</P>
                <List
                  items={[
                    "Razorpay, to take online payments;",
                    "courier companies, to deliver your order;",
                    "manufacturers or their service centres, when we raise a warranty claim for you;",
                    "our email provider, to send verification codes, invoices and updates;",
                    "government authorities, where the law requires it.",
                  ]}
                />
              </>
            ),
          },
          {
            id: "cookies",
            heading: "Cookies",
            body: <P>We use a cookie only to keep you signed in and to make Google sign-in secure. We do not use advertising or tracking cookies.</P>,
          },
          {
            id: "keep",
            heading: "How long we keep it",
            body: (
              <P>
                We keep your account while it is open. Invoices and order records are kept for as long as tax law requires, even if you close your
                account.
              </P>
            ),
          },
          {
            id: "rights",
            heading: "Your choices",
            body: (
              <P>
                You can update your details in My account at any time. To get a copy of your information, correct it, or close your account, contact
                us. We handle your data in line with India&rsquo;s Digital Personal Data Protection Act, 2023.
              </P>
            ),
          },
          contactSection(shop),
        ],
      };
  }
}
