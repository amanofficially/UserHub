import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ==========================================================
// Ye ek chhota helper function hai jo image load fail hone par
// automatically ek backup (fallback) image laga deta hai.
// Isse page kabhi bhi "broken image" icon ke saath nahi dikhega.
// ==========================================================
const handleImageError = (fallbackSeed) => (e) => {
  e.target.onerror = null; // infinite loop se bachne ke liye
  e.target.src = `https://picsum.photos/seed/${fallbackSeed}/900/700`;
};

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - text content */}
          <div className="text-center lg:text-left">
            <span className="inline-block bg-primary-100 text-primary-700 text-sm font-semibold px-4 py-1 rounded-full mb-6">
              Simple &amp; Secure
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 leading-tight">
              User Management, <br />
              <span className="text-primary-600">Made Effortless</span>
            </h1>

            <p className="mt-6 text-lg text-slate-500 max-w-xl mx-auto lg:mx-0">
              Signup, login, roles aur permissions - sab kuch ek hi jagah. Admin
              apne users ko manage kare, aur users apni profile khud control
              kare.
            </p>

            {/* CTA buttons - login state ke hisab se change hote hain */}
            <div className="mt-10 flex justify-center lg:justify-start gap-4">
              {!user ? (
                <>
                  <Link
                    to="/signup"
                    className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition shadow-md"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/login"
                    className="bg-white text-primary-600 border border-primary-200 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition"
                  >
                    Login
                  </Link>
                </>
              ) : (
                <Link
                  to="/dashboard"
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition shadow-md"
                >
                  Go to Dashboard
                </Link>
              )}
            </div>

            {/* Chhoti si trust line, real app jaisa feel dene ke liye */}
            <p className="mt-8 text-sm text-slate-400">
              JWT authentication • Role based access • MongoDB backend
            </p>
          </div>

          {/* Right side - hero image with a floating stat card on top */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
              onError={handleImageError("hero-team")}
              alt="Team collaborating on a laptop"
              className="w-full h-[380px] sm:h-[440px] object-cover rounded-2xl shadow-xl"
            />

            {/* Floating card 1 - top left */}
            <div className="absolute -top-6 -left-6 bg-white rounded-xl shadow-lg px-4 py-3 hidden sm:flex items-center gap-3">
              <div className="w-9 h-9 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-sm">
                ✓
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Secure Login
                </p>
                <p className="text-xs text-slate-400">JWT protected</p>
              </div>
            </div>

            {/* Floating card 2 - bottom right */}
            <div className="absolute -bottom-6 -right-4 bg-white rounded-xl shadow-lg px-4 py-3 hidden sm:flex items-center gap-3">
              <div className="w-9 h-9 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold text-sm">
                A
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Admin Control
                </p>
                <p className="text-xs text-slate-400">Manage every user</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION (heading) ===== */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
          Kya Kya Mil Raha Hai Isme
        </h2>
        <p className="text-slate-500 mt-3 max-w-xl mx-auto">
          Ek chhoti si system, lekin har zaruri feature ke saath.
        </p>
      </section>

      {/* ===== FEATURE ROW 1 - image left, text right ===== */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
          onError={handleImageError("feature-code")}
          alt="Secure login code on screen"
          className="w-full h-72 object-cover rounded-2xl shadow-md"
        />
        <div>
          <div className="w-11 h-11 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center font-bold mb-4">
            1
          </div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">
            Secure Authentication
          </h3>
          <p className="text-slate-500">
            JWT based login/signup jisme password bcrypt se hash hokar database
            me save hota hai. Access token aur refresh token dono use hote hain,
            taaki security aur bhi strong rahe.
          </p>
        </div>
      </section>

      {/* ===== FEATURE ROW 2 - text left, image right (order reversed on mobile) ===== */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <div className="w-11 h-11 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center font-bold mb-4">
            2
          </div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">
            Role Based Access
          </h3>
          <p className="text-slate-500">
            "Admin" aur "User" - dono roles ke liye alag alag permissions aur
            pages set kiye gaye hain. Admin ke paas extra powers hoti hain jo
            normal user ko nahi milti.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
          onError={handleImageError("feature-team")}
          alt="Team discussing roles and access"
          className="order-1 md:order-2 w-full h-72 object-cover rounded-2xl shadow-md"
        />
      </section>

      {/* ===== FEATURE ROW 3 - image left, text right ===== */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
          onError={handleImageError("feature-dashboard")}
          alt="Admin dashboard with charts"
          className="w-full h-72 object-cover rounded-2xl shadow-md"
        />
        <div>
          <div className="w-11 h-11 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center font-bold mb-4">
            3
          </div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">
            Full User Control
          </h3>
          <p className="text-slate-500">
            Admin sabhi users ko dekh sakta hai, edit kar sakta hai aur delete
            bhi kar sakta hai - sab ek hi dashboard se, bina database me
            manually jaaye.
          </p>
        </div>
      </section>

      {/* ===== CTA BANNER SECTION with background image ===== */}
      <section className="relative max-w-6xl mx-auto px-6 mt-16 mb-20">
        <div className="relative rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80"
            onError={handleImageError("cta-banner")}
            alt="Team celebrating success"
            className="w-full h-72 object-cover"
          />
          {/* Dark overlay taaki upar likha text saaf padh sake */}
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Aaj hi apna account banao
            </h2>
            <p className="text-white mb-6 max-w-md">
              Kuch minutes me signup karo aur apna user management system use
              karna shuru karo.
            </p>
            {!user && (
              <Link
                to="/signup"
                className="bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-purple-100 transition shadow-md"
              >
                Free me Sign Up karein
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
