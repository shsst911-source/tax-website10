import { useState } from "react";
import { MessageCircle, X, Phone } from "lucide-react";

export default function NRITaxWebsite() {
  const [chatOpen, setChatOpen] = useState(false);
  const [showQueryForm, setShowQueryForm] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [queryData, setQueryData] = useState({
    name: "",
    mobile: "",
    email: "",
    query: "",
  });
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! 👋 Hello! Welcome to NRI Wealth & Tax Advisory.",
    },
    {
      sender: "bot",
      text: "Click Start Chat to connect with our consultancy team.",
    },
  ]);
  const services = [
    {
      title: "NRI ITR Filing",
      desc: "Professional income tax return filing services for NRIs with complete compliance support.",
    },
    {
      title: "Advance Ruling",
      desc: "Expert guidance for advance tax rulings and international taxation matters.",
    },
    {
      title: "Double Tax Avoidance Agreement (DTAA)",
      desc: "Consultancy on DTAA benefits, foreign income taxation, and tax relief planning.",
    },
    {
      title: "Refund of Tax",
      desc: "Fast and accurate processing support for tax refunds and correction filings.",
    },
    {
      title: "Tax Saving",
      desc: "Strategic tax-saving solutions for individuals, NRIs, and businesses.",
    },
    {
      title: "Tax Consultancy",
      desc: "End-to-end taxation consultancy for Indian and international clients.",
    },
    {
      title: "Financial Advisory",
      desc: "Financial planning and advisory services for wealth growth and stability.",
    },
    {
      title: "Investment Strategy",
      desc: "Customized investment planning based on goals, risk profile, and future targets.",
    },
    {
      title: "Investment Adviser",
      desc: "Professional support for investment decisions, portfolio management, and diversification.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 relative">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              NRI Wealth & Tax Advisory
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Specialized consultancy for NRIs, international taxation, financial advisory, and investment strategies.
            </p>
            <div className="flex gap-4 flex-wrap mb-6">
              <button className="bg-white text-blue-900 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
                Book Consultation
              </button>
              <button className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-blue-900 transition">
                Learn More
              </button>

              
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
            <h2 className="text-2xl font-semibold mb-6">Why Choose Us?</h2>
            <ul className="space-y-4 text-gray-100">
              <li>✔ International Tax Expertise</li>
              <li>✔ NRI Focused Services</li>
              <li>✔ Personalized Financial Advisory</li>
              <li>✔ Transparent & Professional Support</li>
              <li>✔ Investment & Wealth Planning</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Query Form Modal */}
      {showQueryForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-8 relative shadow-2xl">
            <button
              onClick={() => setShowQueryForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X size={24} />
            </button>

            <h2 className="text-3xl font-bold mb-6 text-center text-blue-900">
              Service Query Form
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={queryData.name}
                onChange={(e) => setQueryData({ ...queryData, name: e.target.value })}
                className="w-full border border-gray-300 rounded-2xl px-4 py-3"
              />

              <input
                type="text"
                placeholder="Mobile Number"
                value={queryData.mobile}
                onChange={(e) => setQueryData({ ...queryData, mobile: e.target.value })}
                className="w-full border border-gray-300 rounded-2xl px-4 py-3"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={queryData.email}
                onChange={(e) => setQueryData({ ...queryData, email: e.target.value })}
                className="w-full border border-gray-300 rounded-2xl px-4 py-3"
              />

              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full border border-gray-300 rounded-2xl px-4 py-3 bg-white"
              >
                <option value="">Select Required Service</option>
                <option value="NRI ITR Filing">NRI ITR Filing</option>
                <option value="Advance Ruling">Advance Ruling</option>
                <option value="Double Tax Avoidance Agreement (DTAA)">Double Tax Avoidance Agreement (DTAA)</option>
                <option value="Refund of Tax">Refund of Tax</option>
                <option value="Tax Saving">Tax Saving</option>
                <option value="Tax Consultancy">Tax Consultancy</option>
                <option value="Financial Advisory">Financial Advisory</option>
                <option value="Investment Strategy">Investment Strategy</option>
                <option value="Investment Adviser">Investment Adviser</option>
              </select>

              <textarea
                placeholder="Write your query or service requirement"
                value={queryData.query}
                onChange={(e) => setQueryData({ ...queryData, query: e.target.value })}
                className="w-full border border-gray-300 rounded-2xl px-4 py-3 h-32"
              />

              <form
                action="https://formsubmit.co/rifatax09@gmail.com"
                method="POST"
                onSubmit={() => {
                  alert("Your query has been sent successfully to rifatax09@gmail.com");
                  setShowQueryForm(false);
                }}
              >
                <input type="hidden" name="_subject" value={`New Service Query - ${selectedService}`} />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value="https://formsubmit.co/thanks" />
                <input type="hidden" name="name" value={queryData.name} />
                <input type="hidden" name="mobile" value={queryData.mobile} />
                <input type="hidden" name="email" value={queryData.email} />
                <input type="hidden" name="service" value={selectedService} />
                <input type="hidden" name="query" value={queryData.query} />

                <button
                  type="submit"
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-2xl font-semibold transition"
                >
                  Submit Query
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Services Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-600 text-lg">
            Comprehensive taxation, financial, and investment solutions under one platform.
          </p>
        </div>

        

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition duration-300 border border-gray-100 cursor-pointer"
              onClick={() => {
                setSelectedService(service.title);
                setShowQueryForm(true);
              }}
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-900 font-bold text-xl mb-5">
                {index + 1}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Trusted NRI Wealth & Tax Advisory</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We provide professional taxation and investment consultancy services designed for NRIs, businesses, and individuals seeking global financial solutions.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our mission is to simplify complex tax structures, maximize tax efficiency, and guide clients toward better financial growth.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-8 rounded-3xl text-center shadow-sm">
              <h3 className="text-4xl font-bold text-blue-900">500+</h3>
              <p className="text-gray-600 mt-2">Clients Assisted</p>
            </div>

            <div className="bg-indigo-50 p-8 rounded-3xl text-center shadow-sm">
              <h3 className="text-4xl font-bold text-indigo-900">16+</h3>
              <p className="text-gray-600 mt-2">Years Experience</p>
            </div>

            <div className="bg-cyan-50 p-8 rounded-3xl text-center shadow-sm">
              <h3 className="text-4xl font-bold text-cyan-900">Global</h3>
              <p className="text-gray-600 mt-2">Consultancy Reach</p>
            </div>

            <div className="bg-purple-50 p-8 rounded-3xl text-center shadow-sm">
              <h3 className="text-4xl font-bold text-purple-900">24/7</h3>
              <p className="text-gray-600 mt-2">Client Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Get Expert Consultation</h2>
          <p className="text-gray-300 text-lg mb-10">
            Contact us for professional assistance with taxation, financial planning, and investment strategies.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/10">
              <h3 className="font-semibold text-xl mb-2">Email</h3>
              <p className="text-gray-300">rifatax09@gmail.com</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/10">
              <h3 className="font-semibold text-xl mb-2">Phone</h3>
              <p className="text-gray-300">+91 9358875235</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/10">
              <h3 className="font-semibold text-xl mb-2">Office Hours</h3>
              <p className="text-gray-300">Mon - Sat | 9 AM - 7 PM</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/10">
              <h3 className="font-semibold text-xl mb-2">Office Address</h3>
              <p className="text-gray-300">Apna Bazar, Lata Circle, Jhotwara, Jaipur, Rajasthan</p>
            </div>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg">
            Schedule a Meeting
          </button>
        </div>
      </section>

      {/* AI Chat Agent */}
      <div className="fixed bottom-6 right-6 z-50">
        {!chatOpen && (
          <button
            onClick={() => setChatOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl transition hover:scale-110"
          >
            <MessageCircle size={28} />
          </button>
        )}

        {chatOpen && (
          <div className="w-80 bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            <div className="bg-blue-700 text-white p-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg">AI Tax Assistant</h3>
                <p className="text-sm text-blue-100">Direct Client Support</p>
              </div>

              <button
                onClick={() => setChatOpen(false)}
                className="hover:bg-white/20 p-2 rounded-full transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4 h-72 overflow-y-auto bg-gray-50 space-y-3">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-2xl max-w-[90%] ${
                    msg.sender === "bot"
                      ? "bg-blue-100 text-gray-800 w-fit"
                      : "bg-blue-600 text-white ml-auto w-fit"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="p-4 border-t bg-white space-y-3">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask your tax question..."
                className="w-full border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={async () => {
                  if (!userInput.trim()) return;

                  const newMessage = {
                    sender: "user",
                    text: userInput,
                  };

                  setMessages((prev) => [...prev, newMessage]);

                  const currentInput = userInput;
                  setUserInput("");

                  try {
                    // Replace this API URL with your real AI backend
                    const response = await fetch("https://your-ai-api-url.com/chat", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        message: currentInput,
                      }),
                    });

                    const data = await response.json();

                    setMessages((prev) => [
                      ...prev,
                      {
                        sender: "bot",
                        text: data.reply || "AI assistant is currently unavailable.",
                      },
                    ]);
                  } catch (error) {
                    setMessages((prev) => [
                      ...prev,
                      {
                        sender: "bot",
                        text: "Live AI is not connected yet. Please connect your OpenAI or chatbot API.",
                      },
                    ]);
                  }
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl font-semibold transition"
              >
                Send Message
              </button>

              <a
                href="https://api.whatsapp.com/send?phone=919358875235&text=Hello%20I%20want%20tax%20consultancy%20support"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl font-semibold transition"
              >
                Chat Directly With Me on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      {/* WhatsApp Floating Support */}
      <a
        href="https://api.whatsapp.com/send?phone=919358875235&text=Hello%20I%20want%20to%20connect%20with%20you%20for%20tax%20consultancy"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition hover:scale-110 flex items-center justify-center"
      >
        <Phone size={28} />
      </a>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-6 text-center text-sm">
        © 2026 NRI Wealth & Tax Advisory. All Rights Reserved.
      </footer>
    </div>
  );
}
