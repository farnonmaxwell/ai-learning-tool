import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Briefcase, Target, Lightbulb } from 'lucide-react'

interface CrossProductCTAProps {
  type: 'jass' | 'sass' | 'boss'
}

const products = {
  jass: {
    name: 'JASS',
    title: 'Job Application Support System',
    description: 'Get structured help with your resume, cover letters, and interview prep. Perfect for updating your resume as you learn.',
    icon: Briefcase,
    color: 'bg-blue-50 border-blue-200',
    textColor: 'text-blue-600',
    url: 'https://jass.maxfarnondigital.com',
  },
  sass: {
    name: 'SASS',
    title: 'Skills Assessment Support System',
    description: 'Discover what skills you need and find the right courses to learn them. Great for identifying your next learning goal.',
    icon: Target,
    color: 'bg-green-50 border-green-200',
    textColor: 'text-green-600',
    url: 'https://sass.maxfarnondigital.com',
  },
  boss: {
    name: 'BOSS',
    title: 'Business Owner Support System',
    description: 'Turn your AI knowledge into a side business. Get structured guidance from idea to first customers.',
    icon: Lightbulb,
    color: 'bg-amber-50 border-amber-200',
    textColor: 'text-amber-600',
    url: 'https://boss.maxfarnondigital.com',
  },
}

export function CrossProductCTA({ type }: CrossProductCTAProps) {
  const product = products[type]
  const Icon = product.icon

  return (
    <Card variant="bordered" padding="lg" className={`${product.color} border-2`}>
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${product.color}`}>
          <Icon className={`w-6 h-6 ${product.textColor}`} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{product.title}</h3>
          <p className="text-sm text-gray-600 mb-3">{product.description}</p>
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center text-sm font-medium ${product.textColor} hover:underline`}
          >
            Explore {product.name}
            <span className="ml-1">→</span>
          </a>
        </div>
      </div>
    </Card>
  )
}
