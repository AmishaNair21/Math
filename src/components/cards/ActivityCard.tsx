"use client"

import type React from "react"
import { Clock, Brain, Briefcase, Heart } from "lucide-react"
import { cn } from "@/lib/utils"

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

interface ActivityCardProps {
  activity: Activity
  isSelected: boolean
  onSelect: (id: number) => void
}

const ActivityCard: React.FC<ActivityCardProps> = ({ activity, isSelected, onSelect }) => {
  const handleClick = () => {
    onSelect(activity.id)
    console.log("Selected activity:", activity)
  }

  return (
    <div
      onClick={handleClick}
      className={cn(
        "relative group cursor-pointer rounded-xl p-6 transition-all duration-300",
        "bg-black/80 border border-cyan-400/30 backdrop-blur-sm",
        "hover:border-cyan-400/80 hover:bg-black/90 hover:scale-[1.02] hover:-translate-y-1",
        "hover:shadow-lg hover:shadow-cyan-400/30",
        isSelected &&
          "bg-black/95 border-cyan-400 ring-2 ring-cyan-400/30 scale-[1.02] -translate-y-1 shadow-lg shadow-cyan-400/40",
      )}
      style={
        isSelected
          ? {
              boxShadow:
                "0 0 20px rgba(0, 255, 255, 0.3), 0 0 40px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 255, 255, 0.05)",
            }
          : {}
      }
    >
      {/* Selection indicator */}
      {isSelected && (
        <div
          className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/50"
          style={{ boxShadow: "0 0 15px #00ffff, 0 0 25px #00ffff" }}
        >
          <div className="w-2 h-2 bg-black rounded-full" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors">
          {activity.name}
        </h3>
        <div className="flex items-center gap-1 text-cyan-400/70 bg-cyan-400/10 border border-cyan-400/20 px-2 py-1 rounded-full text-sm">
          <Clock size={14} />
          <span>{activity.time}h</span>
        </div>
      </div>

      {/* Effects */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Brain size={16} className="text-blue-400 drop-shadow-sm" />
            <span className="text-cyan-400/70">Knowledge</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-16 h-2 bg-cyan-400/20 border border-cyan-400/30 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-blue-400 rounded-full transition-all duration-300 shadow-sm"
                style={{
                  width: `${(activity.effects.knowledge / 10) * 100}%`,
                  boxShadow: "0 0 8px rgba(59, 130, 246, 0.5)",
                }}
              />
            </div>
            <span className="text-xs text-cyan-400/70 w-6 text-right">{activity.effects.knowledge}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Briefcase size={16} className="text-orange-400 drop-shadow-sm" />
            <span className="text-cyan-400/70">Career</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-16 h-2 bg-cyan-400/20 border border-cyan-400/30 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-orange-400 rounded-full transition-all duration-300 shadow-sm"
                style={{
                  width: `${(activity.effects.career / 10) * 100}%`,
                  boxShadow: "0 0 8px rgba(251, 146, 60, 0.5)",
                }}
              />
            </div>
            <span className="text-xs text-cyan-400/70 w-6 text-right">{activity.effects.career}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Heart size={16} className="text-green-400 drop-shadow-sm" />
            <span className="text-cyan-400/70">Happiness</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-16 h-2 bg-cyan-400/20 border border-cyan-400/30 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-green-400 rounded-full transition-all duration-300 shadow-sm"
                style={{
                  width: `${(activity.effects.happiness / 10) * 100}%`,
                  boxShadow: "0 0 8px rgba(74, 222, 128, 0.5)",
                }}
              />
            </div>
            <span className="text-xs text-cyan-400/70 w-6 text-right">{activity.effects.happiness}</span>
          </div>
        </div>
      </div>

      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
    </div>
  )
}

export default ActivityCard


