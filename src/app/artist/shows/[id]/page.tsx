"use client";

import { use, useState } from "react";
import Link from "next/link";

const durationOptions = [
  "30 minutes",
  "1 hour",
  "1.5 hours",
  "2 hours",
  "2.5 hours",
  "3 hours",
  "3.5 hours",
  "4 hours",
  "4+ hours",
];

const equipmentOptions = [
  "Microphone",
  "PA System",
  "Monitors",
  "Mixer",
  "Lighting Rig",
  "DJ Equipment",
  "Keyboard/Piano",
  "Guitar Amp",
  "Bass Amp",
  "Drum Kit",
  "Cables & Stands",
  "Wireless System",
];

const eventTypeOptions = [
  "Wedding",
  "Corporate Event",
  "Birthday Party",
  "Private Party",
  "Bar/Restaurant",
  "Festival",
  "Concert",
  "Fundraiser",
  "Holiday Party",
  "Memorial/Funeral",
  "Religious Ceremony",
  "Other",
];

export default function EditShowPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [name, setName] = useState("Jazz Cocktail Hour");
  const [description, setDescription] = useState(
    "Smooth jazz vocals perfect for cocktail hours, receptions, and intimate gatherings. Features a mix of classic standards and modern hits performed with a soulful twist."
  );
  const [showType, setShowType] = useState<"fixed" | "ticketed">("fixed");
  const [bandSize, setBandSize] = useState("3");
  const [duration, setDuration] = useState("2 hours");
  const [repertoire, setRepertoire] = useState<
    "covers" | "originals" | "both"
  >("both");
  const [performanceType, setPerformanceType] = useState<
    "live" | "dj" | "hybrid"
  >("live");
  const [price, setPrice] = useState("400");
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([
    "Microphone",
    "PA System",
    "Monitors",
  ]);
  const [selectedEventTypes, setSelectedEventTypes] = useState<string[]>([
    "Wedding",
    "Corporate Event",
    "Private Party",
  ]);
  const [addOns, setAddOns] = useState([
    { name: "Extra Set (+1 hour)", price: "150", description: "Add another hour of live performance" },
    { name: "PA System & Sound Setup", price: "100", description: "Professional sound system included" },
    { name: "Travel Surcharge", price: "75", description: "For venues 50+ miles away" },
  ]);

  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const priceNum = parseFloat(price) || 0;
  const bookerPays = Math.round(priceNum * 1.2);
  const artistReceives = Math.round(priceNum * 0.8);

  const toggleEquipment = (item: string) => {
    setSelectedEquipment((prev) =>
      prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item]
    );
  };

  const toggleEventType = (item: string) => {
    setSelectedEventTypes((prev) =>
      prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item]
    );
  };

  const addAddOn = () => {
    if (addOns.length < 3) {
      setAddOns([...addOns, { name: "", price: "", description: "" }]);
    }
  };

  const removeAddOn = (index: number) => {
    setAddOns(addOns.filter((_, i) => i !== index));
  };

  const updateAddOn = (
    index: number,
    field: "name" | "price" | "description",
    value: string
  ) => {
    setAddOns(
      addOns.map((a, i) => (i === index ? { ...a, [field]: value } : a))
    );
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDelete = () => {
    if (confirmDelete) {
      setDeleted(true);
    } else {
      setConfirmDelete(true);
    }
  };

  if (deleted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <svg
            className="h-8 w-8 text-red-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
            />
          </svg>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-gray-900">Show Deleted</h2>
        <p className="mt-2 text-sm text-gray-500">
          This show has been permanently removed.
        </p>
        <Link
          href="/artist/shows"
          className="mt-6 inline-block rounded-xl bg-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4338CA]"
        >
          Back to My Shows
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Show</h1>
          <p className="mt-1 text-sm text-gray-500">
            Show ID: {id}
          </p>
        </div>
        <Link
          href="/artist/shows"
          className="text-sm font-medium text-[#4F46E5] hover:text-[#4338CA]"
        >
          Back to Shows
        </Link>
      </div>

      <div className="mt-8 space-y-6">
        {/* Basics */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900">Basics</h3>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Show Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Show Type
              </label>
              <div className="mt-2 flex gap-4">
                <label
                  className={`flex flex-1 cursor-pointer items-center justify-center rounded-xl border-2 p-4 transition-colors ${
                    showType === "fixed"
                      ? "border-[#4F46E5] bg-[#4F46E5]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="showType"
                    value="fixed"
                    checked={showType === "fixed"}
                    onChange={() => setShowType("fixed")}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <p className="font-semibold text-gray-900">Fixed Price</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Flat fee for the entire show
                    </p>
                  </div>
                </label>
                <label
                  className={`flex flex-1 cursor-pointer items-center justify-center rounded-xl border-2 p-4 transition-colors ${
                    showType === "ticketed"
                      ? "border-[#4F46E5] bg-[#4F46E5]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="showType"
                    value="ticketed"
                    checked={showType === "ticketed"}
                    onChange={() => setShowType("ticketed")}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <p className="font-semibold text-gray-900">Ticketed</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Sell individual tickets
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Performance */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900">Performance</h3>
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Band Size
                </label>
                <input
                  type="number"
                  min="1"
                  value={bandSize}
                  onChange={(e) => setBandSize(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                >
                  {durationOptions.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Repertoire
              </label>
              <div className="mt-2 flex gap-3">
                {(["covers", "originals", "both"] as const).map((opt) => (
                  <label
                    key={opt}
                    className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors ${
                      repertoire === opt
                        ? "border-[#4F46E5] bg-[#4F46E5]/5 text-[#4F46E5]"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="repertoire"
                      value={opt}
                      checked={repertoire === opt}
                      onChange={() => setRepertoire(opt)}
                      className="sr-only"
                    />
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Performance Type
              </label>
              <div className="mt-2 flex gap-3">
                {(["live", "dj", "hybrid"] as const).map((opt) => (
                  <label
                    key={opt}
                    className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors ${
                      performanceType === opt
                        ? "border-[#4F46E5] bg-[#4F46E5]/5 text-[#4F46E5]"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="performanceType"
                      value={opt}
                      checked={performanceType === opt}
                      onChange={() => setPerformanceType(opt)}
                      className="sr-only"
                    />
                    {opt === "dj"
                      ? "DJ"
                      : opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900">Pricing</h3>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700">
              Show Price <span className="text-red-500">*</span>
            </label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                $
              </span>
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-lg border border-gray-300 py-2 pl-7 pr-3 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            {priceNum > 0 && (
              <div className="mt-3 rounded-xl bg-gray-50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Booker pays</span>
                  <span className="font-semibold text-gray-900">
                    ${bookerPays}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between text-sm">
                  <span className="text-gray-600">You receive (80%)</span>
                  <span className="font-semibold text-[#10B981]">
                    ${artistReceives}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Media */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900">Media</h3>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 py-8 transition-colors hover:border-[#4F46E5] hover:bg-[#4F46E5]/5">
              <svg
                className="h-8 w-8 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
              <p className="mt-2 text-sm text-gray-500">Upload Photos</p>
              <input
                type="file"
                className="hidden"
                accept="image/*"
                multiple
              />
            </label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 py-8 transition-colors hover:border-[#4F46E5] hover:bg-[#4F46E5]/5">
              <svg
                className="h-8 w-8 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
                />
              </svg>
              <p className="mt-2 text-sm text-gray-500">Upload Videos</p>
              <input
                type="file"
                className="hidden"
                accept="video/*"
                multiple
              />
            </label>
          </div>
        </div>

        {/* Equipment */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Equipment Provided
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {equipmentOptions.map((item) => (
              <label
                key={item}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition-colors ${
                  selectedEquipment.includes(item)
                    ? "border-[#4F46E5] bg-[#4F46E5]/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedEquipment.includes(item)}
                  onChange={() => toggleEquipment(item)}
                  className="h-4 w-4 rounded border-gray-300 text-[#4F46E5] focus:ring-[#4F46E5]"
                />
                <span className="text-gray-700">{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Event Types */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900">Event Types</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {eventTypeOptions.map((item) => (
              <label
                key={item}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition-colors ${
                  selectedEventTypes.includes(item)
                    ? "border-[#4F46E5] bg-[#4F46E5]/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedEventTypes.includes(item)}
                  onChange={() => toggleEventType(item)}
                  className="h-4 w-4 rounded border-gray-300 text-[#4F46E5] focus:ring-[#4F46E5]"
                />
                <span className="text-gray-700">{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Add-ons (up to 3)
          </h3>
          <div className="mt-4 space-y-4">
            {addOns.map((addOn, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 bg-gray-50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    Add-on {idx + 1}
                  </span>
                  {addOns.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeAddOn(idx)}
                      className="text-xs text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Add-on name"
                    value={addOn.name}
                    onChange={(e) => updateAddOn(idx, "name", e.target.value)}
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                  />
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                      $
                    </span>
                    <input
                      type="number"
                      placeholder="Price"
                      value={addOn.price}
                      onChange={(e) =>
                        updateAddOn(idx, "price", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 py-2 pl-7 pr-3 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                    />
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Short description"
                  value={addOn.description}
                  onChange={(e) =>
                    updateAddOn(idx, "description", e.target.value)
                  }
                  className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
              </div>
            ))}
            {addOns.length < 3 && (
              <button
                type="button"
                onClick={addAddOn}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#4F46E5] hover:text-[#4338CA]"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
                Add Another
              </button>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleDelete}
            className={`rounded-xl px-6 py-3 text-sm font-semibold transition-colors ${
              confirmDelete
                ? "bg-red-600 text-white hover:bg-red-700"
                : "border border-red-300 text-red-600 hover:bg-red-50"
            }`}
          >
            {confirmDelete ? "Confirm Delete" : "Delete Show"}
          </button>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="text-sm font-medium text-[#10B981]">
                Changes saved!
              </span>
            )}
            {confirmDelete && (
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            )}
            <button
              type="button"
              onClick={handleSave}
              className="rounded-xl bg-[#4F46E5] px-8 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
