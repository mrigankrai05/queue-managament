export default function Display({ applist, deleteapp, updateapp }) {
  return (
    <>
      <div className="max-h-96 min-w-3xl overflow-y-auto space-y-4 px-1">
        {applist.length != 0 ? (
          applist.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center rounded-2xl border border-white/10 bg-gray-800/80 backdrop-blur-md p-5 shadow-lg transition hover:shadow-xl"
            >
              <div className="flex flex-col gap-1">
                <span className="text-lg font-semibold text-white">
                  {item.name}
                </span>

                <span className="text-sm text-gray-400">
                  {item.appointment}
                </span>

                <span
                  className={`w-fit rounded-full px-3 py-0.5 text-xs font-medium ${
                    item.status === "Waiting"
                      ? "bg-blue-500/20 text-blue-400"
                      : "bg-green-500/20 text-green-400"
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <div className="flex gap-3">
                {item.status == "Waiting" ? (
                  <button
                    className="rounded-lg bg-yellow-400 px-4 py-1.5 text-sm font-semibold text-black transition hover:bg-yellow-300 active:scale-95"
                    onClick={() => updateapp(item.id, "Completed")}
                  >
                    Complete
                  </button>
                ) : null}

                <button
                  className="rounded-lg bg-red-500 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-red-400 active:scale-95"
                  onClick={() => deleteapp(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="flex items-center justify-center rounded-xl border border-dashed border-white/20 bg-gray-800/60 py-10 text-gray-400">
            No Appointments
          </div>
        )}
      </div>
    </>
  );
}
