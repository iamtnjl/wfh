import AdminForm from "./admin-form";

export default function AdminPage() {
  return (
    <main className="admin-shell">
      <section className="admin-panel">
        <p className="eyebrow">Admin</p>
        <h1>CTA URL সেট করুন</h1>
        <p>
          ল্যান্ডিং পেজের প্রধান বাটন কোথায় যাবে, সেটা এখান থেকে আপডেট করুন।
        </p>
        <AdminForm />
      </section>
    </main>
  );
}
