import Link from "next/link";

const SocialIcon = ({ path }) => (
  <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor">
    <path d={path} />
  </svg>
);

const SOCIALS = [
  { name: "Twitter", path: "M23 4.6c-.8.4-1.7.6-2.6.8a4.5 4.5 0 0 0 2-2.5c-.9.5-1.9.9-2.9 1.1a4.5 4.5 0 0 0-7.7 4.1A12.8 12.8 0 0 1 2.6 3.6a4.5 4.5 0 0 0 1.4 6 4.4 4.4 0 0 1-2-.6v.1a4.5 4.5 0 0 0 3.6 4.4 4.5 4.5 0 0 1-2 .1 4.5 4.5 0 0 0 4.2 3.1A9 9 0 0 1 1 19.5a12.8 12.8 0 0 0 6.9 2c8.3 0 12.8-6.9 12.8-12.8v-.6c.9-.6 1.6-1.4 2.3-2.3z" },
  { name: "Facebook", path: "M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.2-1.5 1.6-1.5h1.6V3.7C15.9 3.5 14.9 3.4 13.8 3.4c-2.6 0-4.3 1.6-4.3 4.4v2.1H6.7v3.1h2.8v8h4z" },
  { name: "Instagram", path: "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm0-1.6a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2zm5.4-.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0zM12 3.6c-2.3 0-2.6 0-3.6.1-.9 0-1.5.2-2 .4-.6.2-1 .5-1.4.9-.4.4-.7.8-.9 1.4-.2.5-.3 1.1-.4 2-.1 1-.1 1.3-.1 3.6s0 2.6.1 3.6c0 .9.2 1.5.4 2 .2.6.5 1 .9 1.4.4.4.8.7 1.4.9.5.2 1.1.3 2 .4 1 .1 1.3.1 3.6.1s2.6 0 3.6-.1c.9 0 1.5-.2 2-.4.6-.2 1-.5 1.4-.9.4-.4.7-.8.9-1.4.2-.5.3-1.1.4-2 .1-1 .1-1.3.1-3.6s0-2.6-.1-3.6c0-.9-.2-1.5-.4-2-.2-.6-.5-1-.9-1.4-.4-.4-.8-.7-1.4-.9-.5-.2-1.1-.3-2-.4-1-.1-1.3-.1-3.6-.1z" },
  { name: "YouTube", path: "M21.6 7.2s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C15.9 4 12 4 12 4h0s-3.9 0-6.7.2c-.4 0-1.3.1-2.1.9-.6.6-.8 2.1-.8 2.1S2.2 9 2.2 10.7v1.5c0 1.7.2 3.5.2 3.5s.2 1.5.8 2.1c.8.8 1.9.8 2.3.9 1.7.1 7.2.2 7.2.2s3.9 0 6.7-.2c.4 0 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.2-1.7.2-3.5v-1.5c0-1.7-.2-3.5-.2-3.5zM9.9 14.6V8.8l5.4 2.9-5.4 2.9z" },
];

const columns = [
  {
    title: "Company",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "Help",
    links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "Resources",
    links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-xl font-black tracking-tight">
              SHOP.CO
            </Link>
            <p className="mt-3 text-sm text-gray-500">
              We have clothes that suit your style and which you&apos;re proud to wear. From women to men.
            </p>
            <div className="mt-4 flex gap-2">
              {SOCIALS.map((s) => (
                <span
                  key={s.name}
                  aria-label={s.name}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 text-gray-600"
                >
                  <SocialIcon path={s.path} />
                </span>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-900">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-gray-500 hover:text-gray-900">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row">
          <p className="text-xs text-gray-500">Shop.co © 2000-2023. All Rights Reserved</p>
          <div className="flex gap-2">
            {["VISA", "MC", "PayPal", "ApplePay", "GPay"].map((p) => (
              <span
                key={p}
                className="rounded border border-gray-200 bg-white px-2 py-1 text-[10px] font-medium text-gray-500"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
