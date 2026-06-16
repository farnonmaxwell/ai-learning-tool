'use client'

import { useEffect, useState } from 'react'
import { getModule } from '@/data/curriculum'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Award, Download, Share2 } from 'lucide-react'

interface Props {
  params: Promise<{ moduleId: string }>
}

export default function CertificatePage({ params }: Props) {
  const [module, setModule] = useState<any>(null)
  const [certNumber, setCertNumber] = useState('')

  useEffect(() => {
    params.then(({ moduleId }) => {
      const moduleOrder = parseInt(moduleId)
      const mod = getModule(moduleOrder)
      setModule(mod)
      // Generate a mock certificate number
      setCertNumber(`CERT-${Date.now()}-${moduleOrder}`)
    })
  }, [params])

  if (!module) return null

  const downloadCertificate = () => {
    // In production, this would generate a PDF
    alert('Certificate download would be triggered here. In production, this generates a PDF.')
  }

  const shareCertificate = () => {
    const text = `I just completed the "Learn AI" course, Module ${module.order}: ${module.title}! Check it out at ${window.location.origin}`
    if (navigator.share) {
      navigator.share({
        title: 'Learn AI Certificate',
        text: text,
      })
    } else {
      alert(text)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Certificate of Completion</h1>
        <p className="text-gray-600">You have successfully completed this module</p>
      </div>

      {/* Certificate Display */}
      <Card variant="elevated" padding="lg" className="mb-8 bg-gradient-to-br from-coral-50 to-orange-50 border-2 border-coral-200">
        <div className="text-center py-16">
          <Award className="w-16 h-16 text-coral-600 mx-auto mb-6" />

          <h2 className="text-3xl font-bold text-gray-900 mb-2">Certificate of Completion</h2>

          <div className="my-8 py-6 border-t-2 border-b-2 border-coral-200">
            <p className="text-gray-600 mb-2">This certifies that</p>
            <p className="text-2xl font-bold text-gray-900 mb-6">You</p>
            <p className="text-gray-600 mb-1">has successfully completed</p>
            <p className="text-xl font-semibold text-coral-600 mb-6">
              Module {module.order}: {module.title}
            </p>
            <p className="text-gray-600 text-sm">
              Learn AI: A Step-by-Step Course for Understanding AI Without the Jargon
            </p>
          </div>

          <div className="space-y-2 text-sm text-gray-600">
            <p>Certificate Number: <span className="font-mono font-semibold text-gray-900">{certNumber}</span></p>
            <p>Issued: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
        <Button onClick={downloadCertificate} size="lg">
          <Download className="w-5 h-5 mr-2" />
          Download Certificate
        </Button>
        <Button onClick={shareCertificate} variant="secondary" size="lg">
          <Share2 className="w-5 h-5 mr-2" />
          Share
        </Button>
      </div>

      {/* Next Steps */}
      <Card variant="bordered" padding="lg" className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">What's next?</h3>
        <p className="text-gray-600 mb-6">
          You have completed Module {module.order}. Continue to the next module to deepen your AI knowledge.
        </p>
        {module.order < 4 && (
          <Button href={`/learn/module/${module.order + 1}`}>
            Go to Module {module.order + 1}
          </Button>
        )}
        {module.order === 4 && (
          <Button href="/pricing">
            Unlock Intermediate Modules
          </Button>
        )}
      </Card>
    </div>
  )
}
