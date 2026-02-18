import { useState } from "react";
import { Mail, Phone, MapPin, Send, User, MessageSquare } from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", company: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800 border border-gray-700 mb-6">
            <Mail size={16} className="text-blue-400" />
            <span className="text-sm text-blue-400 font-medium">
              Get in Touch
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Ready to{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Transform
            </span>{" "}
            Your Quality Control?
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Schedule a personalized demo and see how our AI-powered bot can
            protect your business. No commitment required.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 shadow-2xl shadow-black/30 p-8">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Let's Talk
                </h3>
                <p className="text-gray-400 mb-8">
                  Our team ofqualitycontrol experts is ready to help you
                  understand how our AI bot can be tailored to your specific
                  industry needs.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">
                        Email Us
                      </h4>
                      <a
                        href="mailto:sales@fraudbot.ai"
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        sales@qualitycontrol.bot
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Call Us</h4>
                      <a
                        href="tel:+18885551234"
                        className="text-purple-400 hover:text-purple-300 transition-colors"
                      >
                        (888) 555-1234
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">
                        Visit Us
                      </h4>
                      <p className="text-gray-400">
                        123 Tech Street, San Francisco, CA 94107
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-700">
                  <h4 className="font-semibold text-white mb-4">
                    What to Expect
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-gray-400">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>15-minute discovery call</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-400">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>Personalized demo for your industry</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-400">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>Custom risk assessment report</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-400">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>No-pressure pricing discussion</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 shadow-2xl shadow-black/30 p-8">
                <div className="flex items-center gap-3 mb-8">
                  <MessageSquare className="w-6 h-6 text-blue-400" />
                  <h3 className="text-2xl font-bold text-white">
                    Send a Message
                  </h3>
                </div>

                {submitStatus === "success" && (
                  <div className="mb-6 p-4 bg-green-900/30 border border-green-800 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                        <Send className="w-3 h-3 text-white" />
                      </div>
                      <div>
                        <p className="text-green-400 font-medium">
                          Message sent successfully!
                        </p>
                        <p className="text-green-500/80 text-sm">
                          We'll get back to you within 24 hours.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Your Name
                        </div>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          Email Address
                        </div>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Your company (optional)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your qualitycontrol needs, current challenges, or specific questions..."
                    ></textarea>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>

                    <p className="text-sm text-gray-500">
                      We respect your privacy. Your information is secure.
                    </p>
                  </div>
                </form>

                <div className="mt-8 pt-8 border-t border-gray-700">
                  <p className="text-sm text-gray-500">
                    By submitting this form, you agree to our{" "}
                    <a
                      href="#"
                      className="text-blue-400 hover:text-blue-300 underline"
                    >
                      Privacy Policy
                    </a>{" "}
                    and consent to being contacted by our team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}
