const ReviewForm = ({ handleSubmit, revText, labelText, defaultValue }) => (
  <div className="flex flex-col gap-3">
    <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
      {labelText}
    </label>
    <textarea
      ref={revText}
      rows={3}
      defaultValue={defaultValue}
      className="w-full rounded-md border border-cyan-100 bg-white p-3 text-sm text-neutral-900 focus:border-cyan-500 focus:outline-none dark:border-cyan-900 dark:bg-neutral-900 dark:text-neutral-100"
    />
    <button
      type="button"
      onClick={handleSubmit}
      className="self-start rounded-md bg-cyan-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
    >
      Submit
    </button>
  </div>
);

export default ReviewForm;
