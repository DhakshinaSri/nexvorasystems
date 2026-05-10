import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/contact-components/ContactForm";

export default function ContactSection() {
  return (
    <section className="py-20 bg-gray-50">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 px-6 md:px-20">

        {/* Left Content */}
        <div className="lg:col-span-2 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-black mb-4 relative inline-block">
            Let’s Build Something Together
            <span className="absolute left-0 -bottom-2 w-72 h-1.5 bg-[#4a7fdb]"></span>
          </h2>

          <p className="text-gray-600 mb-8 leading-relaxed">
            If you have an idea, a requirement, or a challenge you would like to solve, 
            we are here to help. Reach out to us and let’s discuss how we can work together.
          </p>

          <div className="space-y-8 text-gray-700">

            <div>
              <p className="font-bold mb-4 text-gray-500">Reach Us</p>

              <div className="flex items-center space-x-3 mb-4 font-semibold text-black">
                <Phone className="text-[#4a7fdb] w-5 h-5" />
                <span>+91 XXXXXXXXXX</span>
              </div>

              <div className="flex items-center space-x-3 font-semibold text-black">
                <Mail className="text-[#4a7fdb] w-5 h-5" />
                <span>Email: info@nexvorasystems.in</span>
              </div>
            </div>

            <div>
              <p className="font-bold mb-4 text-gray-500">Our Presence</p>
              <div className="flex items-start space-x-3 font-semibold text-black">
                <MapPin className="text-[#4a7fdb] w-5 h-5 mt-1" />
                <div>
                  <p className="text-gray-600 leading-relaxed">
                    Address
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="font-bold mb-4 text-gray-500">Business Hours</p>
              <div className="flex items-start space-x-3 font-semibold text-black">
                <Clock className="text-[#4a7fdb] w-5 h-5 mt-1" />
                <div>
                  <p className="mb-2">Monday – Saturday: 9:00 AM – 7:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-3 flex items-center">
          <ContactForm />
        </div>

      </div>

    </section>
  );
}