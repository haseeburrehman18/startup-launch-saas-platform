
import React, { Suspense } from 'react'
import SettingContent from '../../../components/SettingContent'
import PageLoader from '../../../components/PageLoader'

export default function SettingPage() {
  return (
    <Suspense
      fallback={
        <PageLoader label="Loading settings..." />
      }
    >
      <SettingContent />
    </Suspense>
  )
}
