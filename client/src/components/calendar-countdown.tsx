import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { CalendarEvent } from "@shared/schema";
import { formatDistanceToNow, isAfter, addDays } from "date-fns";

export default function CalendarCountdown() {
  const { data: events } = useQuery({
    queryKey: ["/api/calendar-events"],
  });

  const getEventIcon = (category: string) => {
    switch (category) {
      case "payment":
        return "fas fa-dollar-sign";
      case "income":
        return "fas fa-plus";
      default:
        return "fas fa-calendar";
    }
  };

  const getEventStyle = (category: string) => {
    switch (category) {
      case "payment":
        return {
          bg: "bg-blue-50",
          border: "border-blue-200",
          iconBg: "bg-primary",
          textColor: "text-primary"
        };
      case "income":
        return {
          bg: "bg-green-50",
          border: "border-green-200",
          iconBg: "bg-green-600",
          textColor: "text-green-600"
        };
      default:
        return {
          bg: "bg-yellow-50",
          border: "border-yellow-200",
          iconBg: "bg-yellow-600",
          textColor: "text-yellow-600"
        };
    }
  };

  const upcomingEvents = events ? events
    .filter((event: CalendarEvent) => {
      const eventDate = new Date(event.date);
      const thirtyDaysFromNow = addDays(new Date(), 30);
      return isAfter(eventDate, new Date()) && !isAfter(eventDate, thirtyDaysFromNow);
    })
    .sort((a: CalendarEvent, b: CalendarEvent) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    )
    .slice(0, 5) : [];

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Calendar & Countdowns
          </CardTitle>
          <div className="flex space-x-2">
            <Button 
              size="sm" 
              className="bg-primary text-white hover:bg-blue-700"
              data-testid="filter-30-days"
            >
              30 Days
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              data-testid="filter-60-days"
            >
              60 Days
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              data-testid="filter-90-days"
            >
              90 Days
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event: CalendarEvent) => {
              const daysUntil = Math.ceil(
                (new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
              );
              const style = getEventStyle(event.category);
              
              return (
                <div
                  key={event.id}
                  className={`flex items-center p-4 rounded-lg border ${style.bg} ${style.border}`}
                  data-testid={`event-${event.id}`}
                >
                  <div className={`flex-shrink-0 w-12 h-12 ${style.iconBg} rounded-lg flex items-center justify-center`}>
                    <i className={`${getEventIcon(event.category)} text-white`}></i>
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900" data-testid={`event-title-${event.id}`}>
                        {event.title}
                      </h4>
                      {event.amount && (
                        <span className={`text-lg font-bold ${event.category === 'income' ? 'text-green-600' : 'text-gray-900'}`} 
                              data-testid={`event-amount-${event.id}`}>
                          {event.category === 'income' ? '+' : ''}${parseFloat(event.amount).toLocaleString()}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600" data-testid={`event-date-${event.id}`}>
                      {daysUntil === 1 ? 'Tomorrow' : `In ${daysUntil} days`} - {new Date(event.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="ml-4 text-right">
                    <div className={`text-2xl font-bold ${style.textColor}`} data-testid={`event-countdown-${event.id}`}>
                      {Math.max(0, daysUntil)}
                    </div>
                    <div className="text-xs text-gray-500">DAYS</div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 text-gray-500">
              <i className="fas fa-calendar-alt text-4xl text-gray-300 mb-4"></i>
              <p>No upcoming events in the next 30 days</p>
              <p className="text-sm mt-2">Add events to see countdown timers</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
