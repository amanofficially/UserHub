// Footer component - pure app me ek hi jagah se manage hota hai
// App.jsx me isko sabse niche daala gaya hai, isliye ye HAR page pe dikhega
const Footer = () => {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left side - brand name */}
        <div>
          <p className="text-lg font-bold text-primary-600">UserHub</p>
          <p className="text-sm text-slate-400 mt-1">
            Simple user management system
          </p>
        </div>

        {/* Right side - credits */}
        <p className="text-sm text-slate-400">
          Made with React + Tailwind + Express + MongoDB
        </p>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} UserHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
