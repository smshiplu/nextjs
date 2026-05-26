export default function EditMode({ 
  formData,
  avatarPreview,
  saving,
  onHandleSubmit,
  onHandleCancelEdit,
  onHandleChange,
  onHandleFileChange
 }) {
  return (
    <form onSubmit={onHandleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <label className="space-y-2">
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</span>
          <input
            name="full_name"
            type="text"
            value={formData.full_name}
            onChange={onHandleChange}
            placeholder="John Doe"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </label>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</span>
          <input
            name="email_address"
            type="email"
            value={formData.email_address}
            onChange={onHandleChange}
            placeholder="john@example.com"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </label>
      </div>

      <div className="grid gap-6 lg:grid-cols-[120px_minmax(0,1fr)]">
        <label className="space-y-2">
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Country</span>
          <select
            name="country_code"
            value={formData.country_code}
            onChange={onHandleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <option value="+880">🇧🇩 +880</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Phone Number</span>
          <input
            name="phone_number"
            type="tel"
            value={formData.phone_number}
            onChange={onHandleChange}
            placeholder="1xxxxxxxxx"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </label>
      </div>

      <div className="space-y-2">
        <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Profile Picture</span>
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
          <input
            type="file"
            accept="image/*"
            onChange={onHandleFileChange}
            className="block w-full cursor-pointer text-slate-700 file:mr-4 file:rounded-full file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700 dark:text-slate-200"
          />
          {avatarPreview && (
            <span className="text-sm text-slate-500 dark:text-slate-400">Preview enabled</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Upload a JPEG or PNG image under 2MB.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:bg-slate-400"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>

          <button
            onClick={onHandleCancelEdit}
            type="button"
            disabled={saving}
            className="inline-flex items-center justify-center rounded-xl bg-zinc-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:bg-slate-400"
          >
            Cancel
          </button>
        </div>

      </div>
    </form>
  )
}
