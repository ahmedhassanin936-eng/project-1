import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent("Customer Inquiry");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );

    window.location.href = `mailto:contact@modern.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="max-w-3xl mx-auto px-5 py-20">
      <div className="text-center mb-12">
        <p className="text-xs tracking-widest text-gray-500 mb-3">
          GET IN TOUCH
        </p>
        <h1 className="text-4xl font-semibold">Contact Us</h1>
        <p className="text-gray-500 mt-4">We'd love to hear from you.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm mb-2">Your Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border p-4 outline-none focus:border-black"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">Email Address</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border p-4 outline-none focus:border-black"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">Message</label>
          <textarea
            required
            rows="6"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full border p-4 outline-none focus:border-black"
            placeholder="How can we help?"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-4 hover:bg-gray-800"
        >
          SEND MESSAGE
        </button>
      </form>
    </main>
  );
}

export default Contact;
