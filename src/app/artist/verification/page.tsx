"use client";

import { useState } from "react";
import Link from "next/link";

interface VerificationStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export default function VerificationPage() {
  const [steps, setSteps] = useState<VerificationStep[]>([
    {
      id: 1,
      title: "Government ID / Business Registration",
      description: "Upload a clear photo or scan of your government-issued ID or business registration document.",
      completed: false,
    },
    {
      id: 2,
      title: "Verification Selfie Video",
      description: "Record a short selfie video (5-15 seconds) stating your name and that you are applying for IOVIS verification.",
      completed: false,
    },
    {
      id: 3,
      title: "Confirmed Email",
      description: "Your email address must be confirmed.",
      completed: true,
    },
    {
      id: 4,
      title: "Confirmed Phone",
      description: "Verify your phone number with a one-time code.",
      completed: false,
    },
    {
      id: 5,
      title: "Proof of Notability",
      description: "Provide evidence of your professional music career: website, press, social media, or past work.",
      completed: false,
    },
  ]);

  const [verificationStatus, setVerificationStatus] = useState<"none" | "pending" | "verified">("none");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const [phoneSent, setPhoneSent] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [pressLinks, setPressLinks] = useState("");
  const [platformLinks, setPlatformLinks] = useState("");
  const [followerCount, setFollowerCount] = useState("");
  const [remarks, setRemarks] = useState("");
  const [idUploaded, setIdUploaded] = useState(false);
  const [videoUploaded, setVideoUploaded] = useState(false);
  const [proofUploaded, setProofUploaded] = useState(false);

  const completedCount = steps.filter((s) => s.completed).length;
  const allCompleted = completedCount === steps.length;

  const toggleStep = (id: number, completed: boolean) => {
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, completed } : s)));
  };

  const handleSubmit = () => {
    setVerificationStatus("pending");
  };

  const handleSendCode = () => {
    if (phoneNumber.trim()) {
      setPhoneSent(true);
    }
  };

  const handleVerifyPhone = () => {
    if (phoneCode.trim()) {
      toggleStep(4, true);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#4F46E5]/10">
          <svg className="h-8 w-8 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
          </svg>
        </div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">Get Verified</h1>
        <p className="mt-2 text-sm text-gray-500">
          The verification badge adds trust for bookers handling significant events. Available to all artists.
        </p>
      </div>

      {/* Status Banner */}
      {verificationStatus === "pending" && (
        <div className="mt-6 rounded-2xl border border-[#F59E0B]/30 bg-[#F59E0B]/5 p-5 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F59E0B]/20">
            <svg className="h-6 w-6 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <h2 className="mt-3 text-lg font-semibold text-gray-900">Your verification is under review</h2>
          <p className="mt-1 text-sm text-gray-600">
            We'll review your submission and notify you within 2-3 business days.
          </p>
        </div>
      )}

      {verificationStatus === "verified" && (
        <div className="mt-6 rounded-2xl border border-[#10B981]/30 bg-[#10B981]/5 p-5 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981]/20">
            <svg className="h-6 w-6 text-[#10B981]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <h2 className="mt-3 text-lg font-semibold text-gray-900">You are verified!</h2>
          <p className="mt-1 text-sm text-gray-600">
            Your verification badge is now visible on your profile and all show listings.
          </p>
        </div>
      )}

      {/* Progress */}
      {verificationStatus === "none" && (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">
              {completedCount} of {steps.length} steps completed
            </span>
            <span className="text-sm text-gray-500">
              {Math.round((completedCount / steps.length) * 100)}%
            </span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-gray-200">
            <div
              className="h-2 rounded-full bg-[#4F46E5] transition-all"
              style={{ width: `${(completedCount / steps.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Verification Steps */}
      {verificationStatus === "none" && (
        <div className="mt-8 space-y-4">
          {/* Step 1: Government ID */}
          <div className={`rounded-2xl border p-5 ${steps[0].completed ? "border-[#10B981]/30 bg-[#10B981]/5" : "border-gray-200 bg-white"}`}>
            <div className="flex items-start gap-4">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                steps[0].completed ? "bg-[#10B981] text-white" : "bg-gray-200 text-gray-600"
              }`}>
                {steps[0].completed ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                ) : (
                  "1"
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{steps[0].title}</h3>
                <p className="mt-1 text-sm text-gray-500">{steps[0].description}</p>
                {!steps[0].completed && (
                  <div className="mt-3">
                    <label className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-gray-300 py-6 transition-colors hover:border-[#4F46E5] hover:bg-[#4F46E5]/5">
                      <div className="text-center">
                        <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                        </svg>
                        <p className="mt-2 text-sm text-gray-500">Click to upload your ID</p>
                        <p className="text-xs text-gray-400">PDF, JPG, or PNG up to 10MB</p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={() => {
                          setIdUploaded(true);
                          toggleStep(1, true);
                        }}
                      />
                    </label>
                  </div>
                )}
                {steps[0].completed && (
                  <p className="mt-2 text-sm font-medium text-[#10B981]">Document uploaded</p>
                )}
              </div>
            </div>
          </div>

          {/* Step 2: Verification Video */}
          <div className={`rounded-2xl border p-5 ${steps[1].completed ? "border-[#10B981]/30 bg-[#10B981]/5" : "border-gray-200 bg-white"}`}>
            <div className="flex items-start gap-4">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                steps[1].completed ? "bg-[#10B981] text-white" : "bg-gray-200 text-gray-600"
              }`}>
                {steps[1].completed ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                ) : (
                  "2"
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{steps[1].title}</h3>
                <p className="mt-1 text-sm text-gray-500">{steps[1].description}</p>
                {!steps[1].completed && (
                  <div className="mt-3">
                    <label className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-gray-300 py-6 transition-colors hover:border-[#4F46E5] hover:bg-[#4F46E5]/5">
                      <div className="text-center">
                        <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                        </svg>
                        <p className="mt-2 text-sm text-gray-500">Click to upload your selfie video</p>
                        <p className="text-xs text-gray-400">MP4 or MOV, 5-15 seconds</p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept="video/*"
                        onChange={() => {
                          setVideoUploaded(true);
                          toggleStep(2, true);
                        }}
                      />
                    </label>
                  </div>
                )}
                {steps[1].completed && (
                  <p className="mt-2 text-sm font-medium text-[#10B981]">Video uploaded</p>
                )}
              </div>
            </div>
          </div>

          {/* Step 3: Confirmed Email */}
          <div className="rounded-2xl border border-[#10B981]/30 bg-[#10B981]/5 p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-sm font-bold text-white">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{steps[2].title}</h3>
                <p className="mt-1 text-sm text-gray-500">{steps[2].description}</p>
                <div className="mt-2 flex items-center gap-2">
                  <svg className="h-4 w-4 text-[#10B981]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  <span className="text-sm text-gray-700">artist@example.com</span>
                  <span className="text-xs font-medium text-[#10B981]">Confirmed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4: Confirmed Phone */}
          <div className={`rounded-2xl border p-5 ${steps[3].completed ? "border-[#10B981]/30 bg-[#10B981]/5" : "border-gray-200 bg-white"}`}>
            <div className="flex items-start gap-4">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                steps[3].completed ? "bg-[#10B981] text-white" : "bg-gray-200 text-gray-600"
              }`}>
                {steps[3].completed ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                ) : (
                  "4"
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{steps[3].title}</h3>
                <p className="mt-1 text-sm text-gray-500">{steps[3].description}</p>
                {!steps[3].completed && (
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                      />
                      <button
                        onClick={handleSendCode}
                        className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4338CA]"
                      >
                        Send Code
                      </button>
                    </div>
                    {phoneSent && (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Enter 6-digit code"
                          value={phoneCode}
                          onChange={(e) => setPhoneCode(e.target.value)}
                          maxLength={6}
                          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                        />
                        <button
                          onClick={handleVerifyPhone}
                          className="rounded-lg bg-[#10B981] px-4 py-2 text-sm font-semibold text-white hover:bg-[#059669]"
                        >
                          Verify
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {steps[3].completed && (
                  <p className="mt-2 text-sm font-medium text-[#10B981]">Phone verified</p>
                )}
              </div>
            </div>
          </div>

          {/* Step 5: Proof of Notability */}
          <div className={`rounded-2xl border p-5 ${steps[4].completed ? "border-[#10B981]/30 bg-[#10B981]/5" : "border-gray-200 bg-white"}`}>
            <div className="flex items-start gap-4">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                steps[4].completed ? "bg-[#10B981] text-white" : "bg-gray-200 text-gray-600"
              }`}>
                {steps[4].completed ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                ) : (
                  "5"
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{steps[4].title}</h3>
                <p className="mt-1 text-sm text-gray-500">{steps[4].description}</p>
                {!steps[4].completed && (
                  <div className="mt-3 space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-600">Website URL</label>
                      <input
                        type="url"
                        placeholder="https://yourwebsite.com"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600">Press Links</label>
                      <textarea
                        rows={2}
                        placeholder="Links to press articles, features, or interviews (one per line)"
                        value={pressLinks}
                        onChange={(e) => setPressLinks(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600">Other Platform Links</label>
                      <input
                        type="text"
                        placeholder="Spotify, Instagram, YouTube, etc."
                        value={platformLinks}
                        onChange={(e) => setPlatformLinks(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600">Total Social Media Followers</label>
                      <input
                        type="text"
                        placeholder="e.g. 5,000"
                        value={followerCount}
                        onChange={(e) => setFollowerCount(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600">Proof of Past Work (upload)</label>
                      <label className="mt-1 flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-gray-300 py-4 transition-colors hover:border-[#4F46E5] hover:bg-[#4F46E5]/5">
                        <div className="text-center">
                          <svg className="mx-auto h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                          </svg>
                          <p className="mt-1 text-xs text-gray-500">Upload photos, contracts, or testimonials</p>
                        </div>
                        <input
                          type="file"
                          className="hidden"
                          multiple
                          onChange={() => setProofUploaded(true)}
                        />
                      </label>
                      {proofUploaded && (
                        <p className="mt-1 text-xs text-[#10B981]">Files uploaded</p>
                      )}
                    </div>
                    <button
                      onClick={() => toggleStep(5, true)}
                      className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4338CA]"
                    >
                      Save Proof of Notability
                    </button>
                  </div>
                )}
                {steps[4].completed && (
                  <p className="mt-2 text-sm font-medium text-[#10B981]">Proof submitted</p>
                )}
              </div>
            </div>
          </div>

          {/* Remarks */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="font-semibold text-gray-900">Additional Remarks (optional)</h3>
            <p className="mt-1 text-sm text-gray-500">
              Anything else you'd like to share to support your verification?
            </p>
            <textarea
              rows={3}
              placeholder="Optional notes for the review team..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              onClick={handleSubmit}
              disabled={!allCompleted}
              className={`w-full rounded-xl py-3 text-sm font-semibold transition-colors ${
                allCompleted
                  ? "bg-[#4F46E5] text-white shadow-sm hover:bg-[#4338CA]"
                  : "cursor-not-allowed bg-gray-200 text-gray-400"
              }`}
            >
              Submit for Verification
            </button>
            {!allCompleted && (
              <p className="mt-2 text-center text-xs text-gray-400">
                Complete all {steps.length} steps above to submit your verification request
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
