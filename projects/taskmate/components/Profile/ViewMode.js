
export default function ViewMode({ formData, onEnableEdit }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</span>
          <div
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {formData.full_name}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</span>
          <div
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {formData.email_address}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[120px_minmax(0,1fr)]">
        <div className="space-y-2">
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Country</span>
          <div
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {formData.country_code || "🇧🇩 +880"}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Phone Number</span>
          <div
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {formData.phone_number}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Member since</span>
        <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
          {new Date(Date(formData.createdAt)).toDateString()}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          onClick={ () => onEnableEdit(true) }
          type="button"
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:bg-slate-400"
        >
          Edit Profile
        </button>
      </div>
    </div>
  )
}
