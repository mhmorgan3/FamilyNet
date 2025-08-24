import { Calendar as CalendarIcon, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { CalendarEvent } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

export default function Calendar() {
  const { data: events, isLoading } = useQuery({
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

  const getEventColor = (category: string) => {
    switch (category) {
      case "payment":
        return "text-danger bg-red-50 border-red-200";
      case "income":
        return "text-success bg-green-50 border-green-200";
      default:
        return "text-primary bg-blue-50 border-blue-200";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Loading calendar events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900" data-testid="calendar-title">
              Calendar & Events
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage your financial calendar and upcoming events
            </p>
          </div>
          <Button className="bg-primary text-white hover:bg-blue-700" data-testid="add-event-button">
            <Plus className="mr-2 h-4 w-4" />
            Add Event
          </Button>
        </div>
      </header>

      <div className="p-6 overflow-y-auto h-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Timeline View */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Upcoming Events</span>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" data-testid="filter-30-days">
                      30 Days
                    </Button>
                    <Button variant="outline" size="sm" data-testid="filter-60-days">
                      60 Days
                    </Button>
                    <Button variant="outline" size="sm" data-testid="filter-90-days">
                      90 Days
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {events && events.length > 0 ? (
                  events
                    .sort((a: CalendarEvent, b: CalendarEvent) => 
                      new Date(a.date).getTime() - new Date(b.date).getTime()
                    )
                    .map((event: CalendarEvent) => {
                      const daysUntil = Math.ceil(
                        (new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                      );
                      
                      return (
                        <div
                          key={event.id}
                          className={`flex items-center p-4 rounded-lg border ${getEventColor(event.category)}`}
                          data-testid={`event-${event.id}`}
                        >
                          <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center" 
                               style={{ backgroundColor: event.color }}>
                            <i className={`${getEventIcon(event.category)} text-white`}></i>
                          </div>
                          <div className="ml-4 flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-gray-900">{event.title}</h4>
                              {event.amount && (
                                <span className="text-lg font-bold text-gray-900">
                                  {event.category === "income" ? "+" : ""}${event.amount}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">
                              {daysUntil > 0 ? `In ${daysUntil} days` : "Today"} - {new Date(event.date).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="ml-4 text-right">
                            <div className="text-2xl font-bold" style={{ color: event.color }}>
                              {Math.max(0, daysUntil)}
                            </div>
                            <div className="text-xs text-gray-500">DAYS</div>
                          </div>
                        </div>
                      );
                    })
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No upcoming events. Add your first event!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Calendar View Placeholder */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Calendar View</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <CalendarIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Calendar integration coming soon</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Event Categories */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Event Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-2 bg-red-50 rounded border border-red-200">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                    <span className="text-sm font-medium">Payments</span>
                  </div>
                  <span className="text-xs text-gray-600">
                    {events?.filter((e: CalendarEvent) => e.category === "payment").length || 0}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 bg-green-50 rounded border border-green-200">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm font-medium">Income</span>
                  </div>
                  <span className="text-xs text-gray-600">
                    {events?.filter((e: CalendarEvent) => e.category === "income").length || 0}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 bg-blue-50 rounded border border-blue-200">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-sm font-medium">Reminders</span>
                  </div>
                  <span className="text-xs text-gray-600">
                    {events?.filter((e: CalendarEvent) => e.category === "reminder").length || 0}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
