import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  details?: string;
  icon?: string;
}

interface InteractiveTimelineProps {
  events: TimelineEvent[];
  title: string;
}

export default function InteractiveTimeline({ events, title }: InteractiveTimelineProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className="w-full">
      <h3 className="text-2xl font-bold mb-8">{title}</h3>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary"></div>

        {/* Events */}
        <div className="space-y-6">
          {events.map((event, index) => (
            <div key={index} className="relative pl-20">
              {/* Timeline dot */}
              <div className="absolute left-0 top-2 w-12 h-12 bg-white border-4 border-primary rounded-full flex items-center justify-center text-xl">
                {event.icon || "📍"}
              </div>

              {/* Event card */}
              <Card
                className={`card-elegant cursor-pointer transition-all duration-300 ${
                  expandedIndex === index ? "ring-2 ring-primary" : ""
                }`}
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-primary mb-1">
                      {event.year}
                    </p>
                    <h4 className="text-lg font-bold">{event.title}</h4>
                    <p className="text-sm text-muted-foreground mt-2">
                      {event.description}
                    </p>
                  </div>

                  <button className="ml-4 p-2 hover:bg-muted rounded-lg transition-colors">
                    {expandedIndex === index ? (
                      <ChevronUp className="w-5 h-5 text-primary" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                </div>

                {/* Expanded content */}
                {expandedIndex === index && event.details && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {event.details}
                    </p>
                  </div>
                )}
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
