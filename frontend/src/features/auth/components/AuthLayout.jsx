function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/60 p-4 sm:p-5">
      <div className="w-full max-w-[450px] rounded-xl p-2 sm:p-4">
        <div className="text-center mb-6">
          <h1 className="text-[28px] text-gray-900 m-0">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-2 text-gray-500 text-[15px] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="w-full">
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;