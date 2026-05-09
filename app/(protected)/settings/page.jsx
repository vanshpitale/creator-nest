// app/(protected)/settings/page.js

import Tabs from "@/components/settings/Tabs";

export default async function Settings() {
  // You can fetch user data here (server-side)
  // const user = await getUser();

  return (
    <div className="min-h-screen flex flex-col py-10 max-w-3xl mx-auto">
      <h1 className="text-3xl sm:text-4xl font-bold">Settings</h1>
      <p className="text-black/50 mt-2">
        Manage your account settings and profile information
      </p>

      <Tabs />
    </div>
  );
}