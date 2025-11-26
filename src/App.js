import React, { useState } from "react";
import { motion } from "framer-motion";
import Logo from "./assets/esarndotcom.jpg";
import Wave from "./assets/wave.jpg";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `ข้อมูลที่ส่ง:\nชื่อ: ${formData.name}\nอีเมล: ${formData.email}\nข้อความ: ${formData.message}`
    );
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="font-sans bg-[#f5fff8] text-gray-800">
      {/* ---------------- NAVBAR ---------------- */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-xl shadow z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo Image */}
          <div className="flex items-center">
            <img
              src={Logo}
              alt="EsarnDotCom Logo"
              className="h-20 w-auto object-contain cursor-pointer"
            />
          </div>

          {/* Menu */}
          <ul className="hidden md:flex space-x-10 text-gray-700 font-medium">
            {[
              "หน้าหลัก",
              "บริการของเรา",
              "บทความความรู้",
              "เกี่ยวกับเรา",
              "ติดต่อเรา",
            ].map((item) => (
              <li
                key={item}
                className="cursor-pointer relative group hover:text-green-600"
              >
                {item}
                <span className="block w-0 group-hover:w-full h-[2px] bg-green-500 transition-all duration-300"></span>
              </li>
            ))}
          </ul>

          {/* Mobile Menu */}
          <div className="md:hidden text-3xl">☰</div>
        </div>
      </nav>

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="relative h-[90vh] flex justify-center items-center overflow-hidden">
        {/* Background Gradient Moving */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-green-200 via-green-100 to-white"
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          style={{ backgroundSize: "200% 200%" }}
        />

        {/* Abstract Glow Circle */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-300/30 rounded-full blur-3xl"></div>

        {/* Abstract Wave - ใช้ไฟล์ wave.jpg */}
        <img
          src={Wave}
          className="absolute bottom-0 w-full opacity-70 object-cover"
          alt="wave"
        />

        {/* Hero Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-center px-6 z-10 max-w-3xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-green-300 leading-tight">
            ผู้ให้บริการพัฒนาเว็บไซต์และโซลูชันดิจิทัลครบวงจร
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-100 leading-relaxed">
            ออกแบบเว็บไซต์ ปรับปรุงเว็บไซต์ เขียนโปรแกรมตามความต้องการ
            พร้อมระบบบริหารงานสำหรับองค์กรทุกประเภท
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded text-white shadow-md">
              ดูบริการของเรา
            </button>

            <button className="border border-green-600 text-green-700 px-6 py-3 rounded hover:bg-green-600 hover:text-white transition">
              ติดต่อเรา
            </button>
          </div>
        </motion.div>
      </section>

      {/* ---------------- ABOUT SECTION ---------------- */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
              className="rounded-2xl shadow-xl"
              alt="About"
            />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-green-200 rounded-full blur-2xl opacity-70"></div>
          </motion.div>

          {/* Right Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-green-700">เกี่ยวกับเรา</h2>

            <p className="text-gray-700 text-lg leading-relaxed">
              บริษัท อีสานดอทคอม จำกัด ให้บริการด้านเทคโนโลยีแบบครบวงจร
              ตั้งแต่จัดทำเว็บไซต์ เขียนโปรแกรม ระบบธุรกิจ CRM/ERP
              และให้คำปรึกษาทางดิจิทัล
            </p>

          </motion.div>
        </div>
      </section>

      {/* ---------------- SERVICES SECTION ---------------- */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-green-100/60 relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-green-200 rounded-full blur-3xl opacity-40"></div>

        <div className="text-center mb-16">
          <h3 className="text-green-600 font-semibold uppercase tracking-wide">
            Our Services
          </h3>
          <h2 className="text-3xl font-bold text-gray-800">บริการของเรา</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "ออกแบบเว็บไซต์",
              desc: "เว็บไซต์ทันสมัย รองรับมือถือทุกขนาด",
            },
            { title: "ระบบธุรกิจ CRM/ERP", desc: "เหมาะกับองค์กรทุกประเภท" },
            { title: "เขียนโปรแกรมเฉพาะทาง", desc: "ปรับแต่งระบบตามต้องการ" },
            {
              title: "ดูแล IT รายเดือน",
              desc: "ดูแลระบบคอมพิวเตอร์ & Network",
            },
            {
              title: "จำหน่ายอุปกรณ์ไอที",
              desc: "คอม กล้อง ปริ้นเตอร์ ราคาพิเศษ",
            },
            {
              title: "ให้คำปรึกษา Digital",
              desc: "KPI / OKR / Transformation",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-white shadow-lg rounded-2xl hover:shadow-2xl cursor-pointer border border-green-100"
            >
              <h3 className="text-xl font-semibold text-green-700 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- CONTACT SECTION (NEW STYLE) ---------------- */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
          {/* ---------- LEFT : GOOGLE MAP ---------- */}
          <div className="w-full h-[420px] rounded-xl overflow-hidden shadow">
            <iframe
              title="Esarn Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.644902908469!2d102.8130673!3d16.4429468!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31228b0a8e2f7f4b%3A0x6d26e4c84b5fb50a!2z4LiV4Li24LiB4Lih4Li04LiBIOC4m-C4suC4h-C4o-C4peC4ouC4h-C4oeC4seC4quC4oQ!5e0!3m2!1sth!2sth!4v1700000000000"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
            ></iframe>

            {/* Contact Text Below Map */}
            <div className="mt-6 text-sm text-gray-700 space-y-2 px-1">
              <p>
                <strong>Call Center:</strong> 083-236-9566
              </p>
              <p>
                <strong>Office Address:</strong> 93/2 ถ. บ้านใหม่บวง ต. ศิลา อ.
                เมือง จ. ขอนแก่น
              </p>

              <p className="pt-2">
                <strong>Service Day:</strong> Mon–Sat
              </p>
              <p>
                <strong>Service Time:</strong> 10:00 – 17:00 (UTC+7)
              </p>

              <p className="pt-2">
                <strong>Email:</strong> support@esarn.com
              </p>
            </div>
          </div>

          {/* ---------- RIGHT : FORM ---------- */}
          <div>
            <h2 className="text-3xl font-semibold text-green-700 mb-6">
              ติดต่อเรา
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 bg-green-50 p-8 rounded-xl shadow-lg border border-green-100"
            >
              {/* Name */}
              <div>
                <label className="block font-medium mb-1">ชื่อ *</label>
                <input
                  type="text"
                  required
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-300"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-medium mb-1">อีเมล *</label>
                <input
                  type="email"
                  required
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-300"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block font-medium mb-1">
                  เบอร์โทรศัพท์ *
                </label>
                <input
                  type="text"
                  required
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-300"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>

              {/* Message */}
              <div>
                <label className="block font-medium mb-1">ข้อความ</label>
                <textarea
                  className="w-full border rounded-lg p-3 h-32 focus:ring-2 focus:ring-green-300"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                ></textarea>
              </div>

              {/* Checkbox */}
              <div className="flex items-center gap-2 text-sm">
                <input type="checkbox" required />
                <span>ฉันยอมรับเงื่อนไขความเป็นส่วนตัว</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg flex items-center justify-center gap-2 shadow-md transition"
              >
                ✉️ ส่งข้อความ
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
