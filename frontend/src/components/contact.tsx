import { useContactForm, useCopyEmail } from './function';

const Contact = () => {
  const { status, handleSubmit } = useContactForm();
  const { copyEmail } = useCopyEmail();

  return (
    <section id="contact" className="section mt-16 sm:mt-24 mb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="glass rounded-3xl p-6 sm:p-8 hover-glow">
            <h2 className="text-2xl sm:text-3xl font-bold">Get in touch</h2>
            <p className="mt-3 text-white/70">
              I'd love to hear about your project. Feel free to reach out.
            </p>
            <div className="mt-5 space-y-3 text-white/80">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/10 grid place-items-center">
                  <svg width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="M20 8l-8 5l-8-5V6l8 5l8-5z"/></svg>
                </div>
                <div 
                  id="copyEmailBtn2" 
                  className="underline hover:text-white cursor-pointer"
                  onClick={copyEmail}
                >
                  atharvsanjaypol@gmail.com
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/10 grid place-items-center">
                  <svg width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.162 19.476c.5.092.684-.216.684-.48c0-.237-.01-1.022-.015-1.853c-2.782.605-3.369-1.183-3.369-1.183c-.454-1.153-1.11-1.461-1.11-1.461c-.908-.62.069-.607.069-.607c1.004.07 1.532 1.032 1.532 1.032c.893 1.53 2.343 1.088 2.913.832c.091-.647.35-1.088.636-1.339c-2.221-.253-4.555-1.11-4.555-4.941c0-1.09.39-1.984 1.029-2.682c-.103-.253-.446-1.27.098-2.646c0 0 .84-.27 2.75 1.025c.797-.221 1.65-.332 2.5-.336c.85.004 1.703.115 2.5.336c1.91-1.296 2.75-1.025 2.75-1.025c.544 1.376.201 2.393.099 2.646c.64.698 1.028 1.592 1.028 2.682c0 3.841-2.337 4.685-4.566 4.933c.36.31.68.919.68 1.853c0 1.338-.012 2.415-.012 2.743c0 .266.18.577.688.479A10 10 0 0 0 12 2"/></svg>
                </div>
                <a href="https://github.com/atharv-2003" target="_blank" rel="noopener noreferrer" ><div className="underline text-white/80 hover:text-white">GitHub</div></a>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/10 grid place-items-center">
                  <svg width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="M5 4h14v2H5zm0 4h14v12H5z"/></svg>
                </div>
                <div 
                  id="downloadCV" 
                  className="underline hover:text-white cursor-pointer"
                  onClick={() => window.print()}
                >
                  Download Résumé (Print)
                </div>
              </div>
            </div>
          </div>

          <form id="contactForm" className="lg:col-span-2 glass rounded-3xl p-6 sm:p-8 hover-glow" onSubmit={handleSubmit}>
            <h3 className="text-xl font-bold">Contact Form</h3>
            <p className="text-white/70 text-sm mt-1">This demo sends locally and shows a success message.</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm text-white/70 mb-1 text-start">Name</label>
                <input type="text" name="name" required className="w-full rounded-xl bg-white/10 ring-1 ring-white/15 px-3 py-2 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-1 text-start" >Email</label>
                <input type="email" name="email" required className="w-full rounded-xl bg-white/10 ring-1 ring-white/15 px-3 py-2 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="you@example.com" />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm text-white/70 mb-1 text-start">Subject</label>
              <input type="text" name="subject" className="w-full rounded-xl bg-white/10 ring-1 ring-white/15 px-3 py-2 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="How can I help?" />
            </div>
            <div className="mt-4">
              <label className="block text-sm text-white/70 mb-1 text-start">Message</label>
              <textarea name="message" rows={5} required className="w-full rounded-xl bg-white/10 ring-1 ring-white/15 px-3 py-2 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="Tell me about your project..."></textarea>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <button className="px-8 py-4 text-white text-xl font-semibold rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-400 border border-transparent bg-clip-padding hover:from-violet-500 hover:to-cyan-400" type="submit">
                Send Message
              </button>
              <span id="formStatus" className={`text-sm ${status.includes('sent') ? 'text-emerald-400' : 'text-white/70'}`}>
                {status}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;