'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface VaccineEntry {
  age: string
  vaccine: string
  disease: string
}

interface FeedingStage {
  age: string
  feed: string
  purpose: string
}

interface LearningModule {
  id: number
  title: string
  icon: string
  description: string
  content: string
  keyPoints?: string[]
  vaccineSchedule?: VaccineEntry[]
  feedingStages?: FeedingStage[]
  diseases?: string[]
  recordsToKeep?: string[]
  customerFeatures?: string[]
  adminFeatures?: string[]
}

interface LearningData {
  learningModules: LearningModule[]
}

export function LearnContent() {
  const [modules, setModules] = useState<LearningModule[]>([])
  const [expandedId, setExpandedId] = useState<number | null>(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchContent() {
      try {
        const response = await fetch('/data/learning-content.json')
        if (!response.ok) throw new Error('Failed to load learning content')
        const data: LearningData = await response.json()
        setModules(data.learningModules)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchContent()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (error) {
    return (
      <Card className="border-destructive bg-destructive/10">
        <CardContent className="pt-6">
          <p className="text-destructive">Error loading content: {error}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-6">
      {modules.map((module) => (
        <Card 
          key={module.id} 
          className="overflow-hidden transition-all hover:shadow-lg cursor-pointer"
          onClick={() => setExpandedId(expandedId === module.id ? null : module.id)}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <span className="text-4xl">{module.icon}</span>
                <div className="flex-1">
                  <CardTitle className="text-xl text-foreground">{module.title}</CardTitle>
                  <CardDescription className="mt-2">{module.description}</CardDescription>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="ml-2 shrink-0"
                onClick={(e) => {
                  e.stopPropagation()
                  setExpandedId(expandedId === module.id ? null : module.id)
                }}
              >
                {expandedId === module.id ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </Button>
            </div>
          </CardHeader>

          {expandedId === module.id && (
            <CardContent className="border-t pt-6 space-y-4">
              <p className="text-muted-foreground leading-relaxed">{module.content}</p>

              {/* Key Points Section */}
              {module.keyPoints && module.keyPoints.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Key Points:</h4>
                  <ul className="space-y-2">
                    {module.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Vaccine Schedule Section */}
              {module.vaccineSchedule && module.vaccineSchedule.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Vaccination Schedule:</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 px-3 font-semibold text-foreground">Age</th>
                          <th className="text-left py-2 px-3 font-semibold text-foreground">Vaccine</th>
                          <th className="text-left py-2 px-3 font-semibold text-foreground">Disease</th>
                        </tr>
                      </thead>
                      <tbody>
                        {module.vaccineSchedule.map((entry, idx) => (
                          <tr key={idx} className="border-b border-border hover:bg-muted/50">
                            <td className="py-2 px-3 text-muted-foreground">{entry.age}</td>
                            <td className="py-2 px-3 text-muted-foreground">{entry.vaccine}</td>
                            <td className="py-2 px-3 text-muted-foreground">{entry.disease}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Feeding Stages Section */}
              {module.feedingStages && module.feedingStages.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Feeding Stages:</h4>
                  <div className="space-y-2">
                    {module.feedingStages.map((stage, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-muted">
                        <div className="font-semibold text-foreground text-sm">{stage.age}</div>
                        <div className="text-sm font-medium text-primary">{stage.feed}</div>
                        <div className="text-xs text-muted-foreground mt-1">{stage.purpose}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Diseases Section */}
              {module.diseases && module.diseases.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Common Diseases:</h4>
                  <ul className="space-y-2">
                    {module.diseases.map((disease, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="text-destructive font-bold mt-0.5">⚠</span>
                        <span>{disease}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Records to Keep Section */}
              {module.recordsToKeep && module.recordsToKeep.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Records to Keep:</h4>
                  <ul className="space-y-2 grid grid-cols-1 md:grid-cols-2">
                    {module.recordsToKeep.map((record, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="text-primary font-bold mt-0.5">✓</span>
                        <span>{record}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Customer Features Section */}
              {module.customerFeatures && module.customerFeatures.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Customer Features:</h4>
                  <ul className="space-y-2">
                    {module.customerFeatures.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="text-primary font-bold mt-0.5">→</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Admin Features Section */}
              {module.adminFeatures && module.adminFeatures.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Admin Features:</h4>
                  <ul className="space-y-2">
                    {module.adminFeatures.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="text-primary font-bold mt-0.5">→</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          )}
        </Card>
      ))}
    </div>
  )
}
