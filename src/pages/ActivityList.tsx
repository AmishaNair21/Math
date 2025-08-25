"use client"
import type React from "react"
import { useState } from "react"
import data from "@/static/data/lifeDecisions.json"
import ActivityCard from "@/components/cards/ActivityCard"
import { Target, Sparkles } from "lucide-react"

interface Activity {
  id: number
  name: string
  time: number
  effects: {
    knowledge: number
    career: number
    happiness: number
  }
}


//todo
const ActivityList: React.FC = () => {
  const [activities] = useState<Activity[]>(data)
  const [selectedActivities, setSelectedActivities] = useState<Set<number>>(new Set())

  const handleActivitySelect = (id: number) => {
    setSelectedActivities((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const selectedCount = selectedActivities.size
  const totalTime = activities
    .filter((activity) => selectedActivities.has(activity.id))
    .reduce((sum, activity) => sum + activity.time, 0)

  return (
    <div className="min-h-screen bg-transparent text-cyan-400">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/90 backdrop-blur-md border-b border-cyan-400/30 shadow-lg shadow-cyan-400/10">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cyan-400/10 rounded-lg border border-cyan-400/30 shadow-lg shadow-cyan-400/20">
                <Target className="w-6 h-6 text-cyan-400 drop-shadow-lg" />
              </div>
              <div>
                <h1
                  className="text-3xl font-bold text-cyan-400"
                  style={{ textShadow: "0 0 0px #00ffff, 0 0 2px #00ffff, 0 0 5px #00ffff" }}
                >
                  Life Decision Forge
                </h1>
                <p className="text-cyan-400/70">Shape your future with intentional choices</p>
              </div>
            </div>

            {selectedCount > 0 && (
              <div className="flex items-center gap-4 bg-black/50 border border-cyan-400/30 rounded-lg px-4 py-2 shadow-lg shadow-cyan-400/20 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400 drop-shadow-lg" />
                  <span className="text-sm font-medium text-cyan-400">{selectedCount} selected</span>
                </div>
                <div className="w-px h-4 bg-cyan-400/30" />
                <span className="text-sm text-cyan-400/70">{totalTime}h total</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Activity Grid */}
      <div className="mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              isSelected={selectedActivities.has(activity.id)}
              onSelect={handleActivitySelect}
            />
          ))}
        </div>

        {/* Empty state */}
        {activities.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-cyan-400/10 border border-cyan-400/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-400/20">
              <Target className="w-8 h-8 text-cyan-400 drop-shadow-lg" />
            </div>
            <h3 className="text-lg font-medium text-cyan-400 mb-2">No activities found</h3>
            <p className="text-cyan-400/70">Start by adding some life decisions to explore.</p>
            <h3 className="text-lg font-medium text-cyan-400 mb-2">You can add diff activities</h3>
            <p className="text-cyan-400/70">Make you future better</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ActivityList


