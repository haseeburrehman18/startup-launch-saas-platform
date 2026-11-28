
import React, { Suspense } from 'react'
import SettingContent from '../../../components/SettingContent'

export default function SettingPage() {
  return (
    <Suspense
      fallback={
        <div className="p-5 min-h-screen">
          Loading settings...
        </div>
      }
    >
      <SettingContent />
    </Suspense>
  )
}
