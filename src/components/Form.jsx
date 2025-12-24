import { useState } from "react";

export default function Form({ adda }) {
  const [service, setService] = useState("");
  const [name, setName] = useState("");

  function done() {
    if (!service.trim() || !name.trim()) return;
    adda(name, service);
    setName("");
    setService("");
  }

  return (
    <>
      <div className="h-80 w-96 rounded-2xl border border-white/20 bg-gray-800/70 backdrop-blur-md p-6 shadow-xl flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Appointment Information
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Enter details to create a new appointment
          </p>
        </div>
        <div className="space-y-4 mt-3">
          <input
            placeholder="Enter Name"
            value={name}
            type="text"
            onChange={(e) => {
              setName(e.target.value);
            }}
            className="w-full rounded-lg bg-gray-900/60 px-4 py-2 text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <select
            value={service}
            onChange={(e) => {
              setService(e.target.value);
            }}
            className="w-full rounded-lg bg-gray-900/60 px-4 py-2 text-white border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="" className="text-gray-400">
              Select a Service
            </option>
            <option value="Payment">Payment</option>
            <option value="Doctor">Doctor Appointment</option>
            <option value="Consultation">Consultation</option>
          </select>
        </div>
        <button
          type="submit"
          onClick={done}
          className="mt-4 w-full rounded-lg bg-indigo-500 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 active:scale-[0.98]"
        >
          Create Appointment
        </button>
      </div>
    </>
  );
}
