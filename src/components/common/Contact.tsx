"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

const recipient = "Ops@alchemylandbase.com";
const serviceId = process.env.NEXT_PUBLIC_ALCHEMY_EMAILJS_SERVICE_ID?.trim();
const templateId = process.env.NEXT_PUBLIC_ALCHEMY_EMAILJS_TEMPLATE_ID?.trim();
const publicKey = process.env.NEXT_PUBLIC_ALCHEMY_EMAILJS_PUBLIC_KEY?.trim();

export default function Contact({ project }: { project?: string }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    purpose: "",
  });

  const [loading, setLoading] = useState(false);

  const submitting = useRef(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!project) return;
    function onRequest(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const purpose = event.target.closest<HTMLElement>("[data-enquiry-purpose]")?.dataset.enquiryPurpose;
      if (purpose) setFormData((current) => ({ ...current, purpose }));
    }

    document.addEventListener("click", onRequest);
    return () => document.removeEventListener("click", onRequest);
  }, [project]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current) return;
    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const purpose = formData.purpose.trim();
    if (!name || !purpose) {
      toast.error("Please enter your name and the purpose of your enquiry.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (!/^\+?[\d ().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    submitting.current = true;
    setFailed(false);
    setLoading(true);

    const toastId = toast.loading("Sending your message...");

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Alchemy email configuration is incomplete.");
      }

      // The saved Alchemy template fixes the recipient and uses email as Reply-To.
      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          email,
          phone,
          purpose: project ? `${project} — ${purpose}` : purpose,
        },
        { publicKey }
      );

      toast.success("We’ll connect with you soon 🤝", { id: toastId });
      setFormData({ name: "", email: "", phone: "", purpose: "" });
    } catch {
      setFailed(true);
      toast.error("Unable to send. Please retry or email us directly.", { id: toastId });
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="container_section scroll-mt-16">
      <div className="container_content">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full justify-center rounded-2xl overflow-hidden">
          {/* Left Section */}
          <div className="relative flex items-start justify-start bg-black text-white p-6 sm:p-10">
            <Image
              src="/contact.webp"
              alt=""
              fill
              sizes="(min-width: 1280px) 608px, (min-width: 768px) 50vw, calc(100vw - 32px)"
              className="object-cover object-top-left"
            />
            <h2 className="relative text-3xl font-semibold leading-snug max-w-xs">
              Turn open land into a timeless retreat for your family.
            </h2>
          </div>

          {/* Right Section */}
          <div className="min-w-0 p-6 sm:p-10">
            {/* Logo */}
            <div className="flex justify-center md:justify-start mb-4">
              <Image src="/Alchemy_logo.png" alt="Alchemy Landbase" width={56} height={56} unoptimized />
            </div>

            <h3 className="text-xl font-bold text-gray-800">Contact Us</h3>
            <p className="text-sm text-gray-600 mb-4">
              Let’s turn your dream farmhouse into a lasting legacy—get in touch today.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                autoComplete="name"
                aria-label="Name"
                maxLength={100}
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="min-w-0 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-yellow-600"
              />
              <input
                type="email"
                name="email"
                autoComplete="email"
                aria-label="Email"
                maxLength={254}
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="min-w-0 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-yellow-600"
              />
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                aria-label="Phone number"
                maxLength={30}
                placeholder="Phone No."
                value={formData.phone}
                onChange={handleChange}
                required
                className="min-w-0 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-yellow-600"
              />
              <input
                type="text"
                name="purpose"
                autoComplete="off"
                aria-label="Purpose"
                maxLength={500}
                placeholder="Purpose"
                value={formData.purpose}
                onChange={handleChange}
                required
                className="min-w-0 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-yellow-600"
              />

              <button
                type="submit"
                disabled={loading}
                className={`${
                  loading ? "bg-gray-500" : "bg-[#B47F2B] hover:bg-yellow-800"
                } cursor-pointer text-white py-2 px-4 rounded-md font-medium transition-colors`}
              >
                {loading ? "Sending..." : "Submit Now"}
              </button>
              {failed && (
                <p role="alert" className="text-sm text-gray-800">
                  Your enquiry hasn’t been sent. Please retry or email{" "}
                  <a href={`mailto:${recipient}`} className="underline [overflow-wrap:anywhere]">
                    {recipient}
                  </a>.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
