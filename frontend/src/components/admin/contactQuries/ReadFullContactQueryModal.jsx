export function ReadFullContactQueryModal ({
  onClose,
  name,
  message,
  phone,
  email,
}) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded-lg shadow-2xl w-full max-w-2xl mx-auto transform transition-all duration-300 ease-out scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{name}</h2>
            <div className="flex items-center mt-2">
              <p className="text-gray-500 text-sm mr-2">Phone:</p>
              <p className="text-gray-700 text-sm">{phone}</p>
            </div>
            <div className="flex items-center mt-2">
              <p className="text-gray-500 text-sm mr-2">Email:</p>
              <p className="text-gray-700 text-sm">{email || "-"}</p>
            </div>
            <div className="flex items-center mt-2">
              <p className="text-gray-500 text-sm mr-2">Date:</p>
              <p className="text-gray-700 text-sm">
                {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold leading-none cursor-pointer"
          >
            ×
          </button>
        </div>
        <p className="text-gray-700 mb-6 leading-relaxed">
          {message || "No message available."}
        </p>
      </div>
    </div>
  );
};
