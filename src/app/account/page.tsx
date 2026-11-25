import type { Metadata } from "next";
import { AccountView } from "./AccountView";

export const metadata: Metadata = { title: "My account" };

export default function AccountPage() {
  return (
    <div className="wrap section">
      <AccountView />
    </div>
  );
}
