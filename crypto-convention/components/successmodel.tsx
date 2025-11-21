"use client"

import React from "react"

type SuccessModalProps = {
  isOpen: boolean
  onClose: () => void
}

export default function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black opacity-50"
        onClick={onClose}
        aria-hidden="true"
      ></div>

      <div
        role="dialog"
        aria-modal="true"
        className="bg-white rounded-lg p-6 z-10 max-w-md w-full mx-4"
      >
        <h3 className="text-xl font-semibold mb-3">Registration Submitted</h3>
        <p className="mb-4 text-sm text-gray-700">
          Thank you — your registration has been received. We'll email your online pass shortly.
        </p>
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
