export type LegalDocId = "privacy" | "terms" | "refund";

export type LegalDoc = {
  id: LegalDocId;
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
};

/**
 * JRTV app-specific legal copy shown in-app.
 * Covers features that ship today and capabilities we may add later (accounts,
 * comments, analytics, ad networks, live IAP). Have counsel review before
 * App Store / Play submission.
 */
export const LEGAL_DOCS: Record<LegalDocId, LegalDoc> = {
  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    updated: "December 15, 2026",
    sections: [
      {
        heading: "Who we are",
        body: "JRTV is a mobile app from Cristian Paez Jr Studios (“we”, “us”). This Privacy Policy explains how the JRTV app collects, uses, and shares information when you use the app on iOS or Android.",
      },
      {
        heading: "Information we collect",
        body: "Depending on how you use JRTV, we may process: (1) profile details you set in the app (such as display name, @username, optional gender preference, and a profile photo), which today are stored on your device and may later sync to an account if you sign in; (2) account credentials and Studio Pass details if sign-in or subscriptions are enabled; (3) device and app diagnostics (for example app version, OS, crash logs); (4) on-device preferences (bookmarks, recents, library progress, theme, ticket balance, and similar settings); (5) purchase and entitlement records for digital goods or subscriptions processed by Apple or Google; (6) shop-related data when you browse merch in-app or check out with our merch partner (Fourthwall)—payment for merch is handled on their hosted checkout, not by us collecting your card in the app; (7) content you submit if community features ship (for example comments or likes); (8) approximate view or engagement signals used to power rankings or “What’s Popular,” if analytics are enabled; (9) information you send when you use Spotted a Bug? or otherwise contact support (including email).",
      },
      {
        heading: "How we use information",
        body: "We use information to operate and improve JRTV: show and personalize discovery and search, remember your library and settings, process App Store / Google Play purchases and restores, show studio promotions or third-party ads when enabled, moderate community features if offered, prevent abuse, fulfill or support merch orders via our shop partner, and communicate about the app or studio when appropriate.",
      },
      {
        heading: "Purchases & billing",
        body: "Tickets, Studio Pass, and other digital purchases or subscriptions offered inside JRTV are billed by Apple or Google when those products are configured. We do not receive your full payment card details for those purchases. Purchase status may be used to unlock features or restore entitlements on your devices. Physical merchandise is paid on Fourthwall’s hosted checkout; Fourthwall (and its processors) handle that payment data under their policies.",
      },
      {
        heading: "Ads & promotions",
        body: "JRTV may show studio (“house”) promotions in reserved ad slots. We may later show ads from advertising partners (for example a mobile ad network). Partners may use device identifiers or similar technologies subject to their own policies and your platform privacy settings, including App Tracking Transparency on iOS where required. You can limit tracking in system settings where the platform allows it.",
      },
      {
        heading: "Accounts, usernames & community (when enabled)",
        body: "If we offer sign-in, cloud-synced profiles, unique @usernames, multi-creator identity, comments, likes, or similar features, we will process the account and community data needed to run them (including content you post and reports about abuse). Public profile fields you choose to show may be visible to other users. We may moderate, remove, or restrict content or accounts that violate our Terms.",
      },
      {
        heading: "Analytics & rankings (when enabled)",
        body: "If we wire view, watch, or engagement analytics, we may use aggregated or account-linked signals to power features such as Trending, Popular, or What’s Popular. We use this to improve recommendations and studio reporting, not to sell your personal information.",
      },
      {
        heading: "Sharing",
        body: "We may share information with service providers who help run the app (hosting such as our backend/database providers, analytics, crash reporting, email or support tools, membership/store partners such as Fourthwall for merch), with Apple/Google for billing, with ad partners when ads are enabled, or when required by law. We do not sell your personal information.",
      },
      {
        heading: "Data stored on your device",
        body: "Some data (for example local profile avatar, display name, username, optional gender preference, bookmarks, recents, theme, and ticket balance) is stored on your device today. Clearing app data or uninstalling may remove it. If cloud sync or accounts ship later, some of that data may also be stored on our servers tied to your account.",
      },
      {
        heading: "Children",
        body: "JRTV is not directed to children under 13 (or the minimum age in your region). We do not knowingly collect personal information from children. If you believe a child has provided personal information, contact us and we will take appropriate steps.",
      },
      {
        heading: "Your choices",
        body: "You can adjust device permissions (including photos/camera used for a profile avatar), limit tracking where available, delete local app data, manage subscriptions and digital purchases in your Apple ID or Google Play account settings, and use Spotted a Bug? or email to reach us. Contact us to request access or deletion of personal information we hold about you, subject to legal limits. Merch order data held by Fourthwall is also subject to their controls and policies.",
      },
      {
        heading: "Contact",
        body: "Privacy questions: contactme@cristianpaezjrstudios.com, cristianpaezjrstudios.com contact options, or the support channel on the JRTV store listing.",
      },
    ],
  },
  terms: {
    id: "terms",
    title: "Terms of Service",
    updated: "December 15, 2026",
    sections: [
      {
        heading: "Agreement",
        body: "By downloading or using the JRTV mobile app, you agree to these Terms of Service. If you do not agree, do not use the app. JRTV is provided by Cristian Paez Jr Studios.",
      },
      {
        heading: "The service",
        body: "JRTV lets you browse and consume studio content (such as videos, comics, and books), search and discover titles, manage a personal library and local profile, view promotions, report bugs, optionally buy Tickets or subscribe to Studio Pass when those products are live, and browse official merch with checkout on our shop partner. Features may change over time—including accounts, comments, likes, rankings driven by analytics, and third-party ads.",
      },
      {
        heading: "Local profile",
        body: "You may set a display name, @username, optional gender (Male, Female, Trans, Other), and avatar stored on your device. Gender is optional and used for on-device splash quotes; it is not shared. Display name changes are limited (currently 3). Username changes are limited (currently 5). Usernames may later become unique across accounts when sign-in ships. Do not upload avatars or names that infringe others’ rights or violate acceptable use.",
      },
      {
        heading: "Accounts & Studio Pass",
        body: "When configured, Studio Pass tiers (such as Fan, Crew, VIP) are offered through Apple or Google subscriptions (In-App Purchase / Play Billing)—not as an Apple/Google digital purchase substitute via the merch shop. If we later offer sign-in, cloud profile sync, or multi-creator identity, you are responsible for activity under your accounts and for keeping credentials secure.",
      },
      {
        heading: "Digital purchases (Tickets & subscriptions)",
        body: "Tickets and similar digital goods or subscriptions sold inside JRTV use Apple In-App Purchase or Google Play Billing when product IDs are configured. Prices, availability, billing, cancellation, and refunds for those purchases are governed by Apple’s or Google’s rules in addition to these Terms. Tickets have no cash value outside the app and are licensed, not sold, for use in JRTV. Restore purchases using the same Apple ID or Google account.",
      },
      {
        heading: "Physical store / merch",
        body: "Physical merchandise may be listed in the in-app Shop and purchased via Fourthwall’s hosted checkout (not Apple/Google IAP). Product, shipping, taxes, and order terms for merch are handled by that shop partner under their policies. Digital download products, if shown during preview or on the web, are not a substitute for App Store / Play rules: digital goods meant to unlock in-app features must use platform billing when sold from the iOS/Android app.",
      },
      {
        heading: "Community features (when enabled)",
        body: "If comments, likes, or similar features are available, you grant us a license to host and display your posts in connection with JRTV. You must not post illegal, harassing, infringing, or spam content. We may remove content or suspend access. Moderation does not create a duty to monitor all posts.",
      },
      {
        heading: "Acceptable use",
        body: "You may not misuse JRTV, attempt to break security, scrape content at scale, infringe intellectual property, abuse support channels, manipulate rankings or analytics, or interfere with other users. We may suspend access for violations.",
      },
      {
        heading: "Content & IP",
        body: "App content, branding, and software are owned by Cristian Paez Jr Studios or its licensors (including other creators if multi-creator features ship). You get a limited, personal, non-transferable license to use JRTV as offered. You may not copy, redistribute, or commercially exploit content except as allowed by the app or applicable law (including fair use).",
      },
      {
        heading: "Support & bug reports",
        body: "You may report issues with Spotted a Bug? (in-app form and/or email). Reports may include device and app version details you submit. Support is provided as available and does not guarantee a fix timeline.",
      },
      {
        heading: "Disclaimers",
        body: "JRTV is provided “as is.” To the fullest extent permitted by law, we disclaim warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not guarantee uninterrupted or error-free service, accurate rankings placeholders, or availability of every title or shop product.",
      },
      {
        heading: "Limitation of liability",
        body: "To the fullest extent permitted by law, Cristian Paez Jr Studios is not liable for indirect, incidental, special, consequential, or punitive damages, or for loss of data, profits, or goodwill arising from your use of JRTV. Merch fulfillment issues are primarily handled under Fourthwall’s policies.",
      },
      {
        heading: "Changes",
        body: "We may update these Terms as features launch (for example accounts, ads, or live IAP). Continued use after changes means you accept the updated Terms. Material changes may be noted in the app or store listing.",
      },
      {
        heading: "Contact",
        body: "Questions about these Terms: contactme@cristianpaezjrstudios.com, cristianpaezjrstudios.com, or the support email on the app store listing.",
      },
    ],
  },
  refund: {
    id: "refund",
    title: "Refund Policy",
    updated: "December 15, 2026",
    sections: [
      {
        heading: "Digital purchases in JRTV",
        body: "Tickets, Studio Pass, and other digital items or subscriptions bought inside JRTV are processed by Apple or Google when those products are live. Refund requests for those charges are handled through Apple or Google’s refund process—not by charging a card inside the app, and not through Fourthwall.",
      },
      {
        heading: "How to request a digital refund",
        body: "iOS: use reportaproblem.apple.com or Account settings for purchase history. Android: use Google Play order history / refunds. We may assist with entitlement issues after a platform refund is approved, but the store decides refund eligibility for In-App Purchases and subscriptions.",
      },
      {
        heading: "Studio Pass subscriptions",
        body: "If you subscribe to a paid Studio Pass through Apple or Google, billing, renewal, and cancellation follow that store’s subscription tools. Cancel in your Apple ID or Google Play subscriptions settings to stop renewal. Refunds for subscription periods already billed follow Apple/Google rules.",
      },
      {
        heading: "Physical merchandise (Fourthwall)",
        body: "Merch ordered through the in-app Shop → Fourthwall hosted checkout follows that shop’s refund, return, and shipping policies (see the shop’s Refund Policy and Fourthwall help). Contact Fourthwall order support for shipment, damage, or return issues. Studio support can help point you to the right channel but does not process card refunds for Fourthwall orders.",
      },
      {
        heading: "Digital goods on the web shop",
        body: "Digital downloads sold only on the web or partner shop (not as Apple/Google IAP) follow that shop’s policies. Digital items that unlock features inside the iOS/Android app are intended to be sold via platform billing when offered in-app.",
      },
      {
        heading: "App issues (paid but not unlocked)",
        body: "If an IAP succeeded but Tickets or Studio Pass access did not appear, try Restore Purchases in the Tickets or Pass screens, confirm you are on the same Apple ID / Google account, then contact studio support with the approximate time of purchase and platform. Use Spotted a Bug? or email contactme@cristianpaezjrstudios.com.",
      },
      {
        heading: "Contact",
        body: "For help: contactme@cristianpaezjrstudios.com, cristianpaezjrstudios.com, or the email on the JRTV store listing. Include your platform (iOS/Android) and whether the charge was Apple, Google, or Fourthwall.",
      },
    ],
  },
};

export const LEGAL_DOC_LIST: { id: LegalDocId; title: string }[] = [
  { id: "privacy", title: LEGAL_DOCS.privacy.title },
  { id: "terms", title: LEGAL_DOCS.terms.title },
  { id: "refund", title: LEGAL_DOCS.refund.title },
];
