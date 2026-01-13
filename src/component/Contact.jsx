import React from "react";

function Contact() {

   const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
  event.preventDefault();
  setResult("Sending...");

  const formData = new FormData(event.target);
  formData.append("access_key", "34126d6f-5e8f-46e0-875e-bad8f423e16a");

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (data.success) {
    setResult("Form Submitted Successfully");
    event.target.reset();
  } else {
    setResult(data.message);
  }
};



  return (
    <section id="contact" className="mt-20">

      <div className="relative min-h-screen">

        {/* STICKY BACKGROUND IMAGE */}
        <div
          className="hidden md:block sticky top-0 h-screen w-full"
          style={{
            backgroundImage:
              "url('https://media.istockphoto.com/id/678860570/photo/young-nerd-girl-with-thinking-cap.jpg?s=612x612&w=0&k=20&c=C6RYPUJDa72XXIPtNDOl7iuBDslXF6s32FLEIPFzLsE=')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>

        {/* CONTENT OVER IMAGE */}
        <div className="relative md:-mt-screen min-h-screen
                        bg-black/60 flex items-center justify-center px-4">

          <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl p-6 md:p-10">

            {/* HEADING */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-blue-800">
                CONTACT US
                <span className="block h-[3px] w-16 bg-blue-700 mx-auto mt-2"></span>
              </h1>
              <p className="text-gray-600 mt-3">
                We would love to hear from you. Get in touch with us.
              </p>
            </div>

            {/* CONTENT GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* LEFT INFO */}
              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold text-lg">School Address</h3>
                  <p className="text-gray-600">
                    SONA Memorial Higher Secondary School  
                    <br />
                    Narmadapuram, Madhya Pradesh
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <p className="text-gray-600">+91 98765 43210</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <p className="text-gray-600">sonaschool@email.com</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">School Timings</h3>
                  <p className="text-gray-600">Mon – Sat : 8:00 AM – 2:00 PM</p>
                </div>
              </div>

              {/* RIGHT FORM */}
              <form onSubmit={onSubmit} className="space-y-4">

  <input
    name="name"
    type="text"
    placeholder="Your Name"
    required
    className="w-full border rounded-lg px-4 py-2"
  />

  <input
    name="email"
    type="email"
    placeholder="Your Email"
    required
    className="w-full border rounded-lg px-4 py-2"
  />

  <textarea
    name="message"
    rows="4"
    placeholder="Your Message"
    required
    className="w-full border rounded-lg px-4 py-2"
  ></textarea>

  <button type="submit" className="bg-blue-500 rounded py-2 px-4">Send Message</button>
</form>


            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
